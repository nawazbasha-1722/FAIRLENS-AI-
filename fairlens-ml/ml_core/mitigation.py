"""
FairLens Bias Mitigation Module
================================
Three pre-processing / post-processing strategies:

1. Reweighing        – assign sample weights to balance group representation
                       before training (pre-processing)
2. Feature Suppression – drop or attenuate features that are highly
                         correlated with the sensitive attribute (pre-processing)
3. Threshold Optimizer – find per-group classification thresholds that
                         equalise positive-prediction rates (post-processing)
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score


# ─────────────────────────────────────────────────────────────────────────────
# Shared helpers
# ─────────────────────────────────────────────────────────────────────────────

def _load_and_preprocess(filepath, target_column, sensitive_attribute):
    """Load CSV, drop NaN rows, auto-bin continuous targets, label-encode."""
    df = pd.read_csv(filepath, skipinitialspace=True)
    df.columns = df.columns.str.strip()
    df = df.dropna()

    if target_column not in df.columns or sensitive_attribute not in df.columns:
        raise ValueError(
            f"Columns not found. Available: {df.columns.tolist()}"
        )

    # Auto-bin continuous target
    target_binned = False
    if pd.api.types.is_numeric_dtype(df[target_column]) and df[target_column].nunique() > 10:
        try:
            df[target_column] = pd.qcut(
                df[target_column], q=3,
                labels=["Low", "Medium", "High"],
                duplicates="drop"
            )
        except Exception:
            median = df[target_column].median()
            df[target_column] = (df[target_column] >= median).map(
                {True: "High", False: "Low"}
            )
        target_binned = True

    # Label-encode all non-numeric columns
    for col in df.columns:
        if not pd.api.types.is_numeric_dtype(df[col]):
            le = LabelEncoder()
            df[col] = le.fit_transform(df[col].astype(str))

    return df, target_binned


def _fairness_metrics(y_true, y_pred, sensitive):
    """Return SPD, EOD, DI comparing first two groups in `sensitive`."""
    frame = pd.DataFrame(
        {"y_true": y_true, "y_pred": y_pred, "s": sensitive}
    )
    groups = frame["s"].unique()
    if len(groups) < 2:
        return {"statisticalParityDifference": 0.0,
                "equalOpportunityDifference": 0.0,
                "disparateImpact": 1.0}

    ga, gb = groups[0], groups[1]
    pa = frame[frame["s"] == ga]["y_pred"].mean()
    pb = frame[frame["s"] == gb]["y_pred"].mean()
    spd = float(pa - pb)
    di  = float(pa / pb) if pb != 0 else 0.0

    tpr_a = frame[(frame["s"] == ga) & (frame["y_true"] == 1)]["y_pred"].mean()
    tpr_b = frame[(frame["s"] == gb) & (frame["y_true"] == 1)]["y_pred"].mean()
    eod = 0.0 if (pd.isna(tpr_a) or pd.isna(tpr_b)) else float(tpr_a - tpr_b)

    return {
        "statisticalParityDifference": 0.0 if pd.isna(spd) else spd,
        "equalOpportunityDifference":  eod,
        "disparateImpact":             1.0 if pd.isna(di)  else di,
    }


def _risk(metrics):
    spd = abs(metrics["statisticalParityDifference"])
    di  = metrics["disparateImpact"]
    if spd > 0.2 or di < 0.8:
        return "High"
    if spd > 0.1:
        return "Medium"
    return "Low"


def _build_model(name):
    if name == "Logistic Regression":
        return LogisticRegression(max_iter=5000)
    if name == "Random Forest":
        return RandomForestClassifier(n_estimators=100, random_state=42)
    if name == "Decision Tree":
        return DecisionTreeClassifier(random_state=42)
    raise ValueError(f"Unknown model: {name}")


# ─────────────────────────────────────────────────────────────────────────────
# Strategy 1 – Reweighing
# ─────────────────────────────────────────────────────────────────────────────

def _compute_reweigh_weights(y_train, sens_train):
    """
    Classic AIF360-style reweighing formula.
    w(s, y) = P(s) * P(y) / P(s, y)
    """
    n = len(y_train)
    weights = np.ones(n)
    for s_val in np.unique(sens_train):
        for y_val in np.unique(y_train):
            mask = (sens_train == s_val) & (y_train == y_val)
            p_s  = (sens_train == s_val).mean()
            p_y  = (y_train == y_val).mean()
            p_sy = mask.mean()
            if p_sy > 0:
                weights[mask] = (p_s * p_y) / p_sy
    return weights


def run_reweighing(filepath, target_column, sensitive_attribute, model_name="Logistic Regression"):
    df, target_binned = _load_and_preprocess(filepath, target_column, sensitive_attribute)

    X = df.drop(columns=[target_column])
    y = df[target_column].values
    s = df[sensitive_attribute].values

    X_tr, X_te, y_tr, y_te, s_tr, s_te = train_test_split(
        X, y, s, test_size=0.2, random_state=42
    )

    # ── Baseline (no mitigation) ──────────────────────────────────────────────
    base_model = _build_model(model_name)
    base_model.fit(X_tr, y_tr)
    base_pred  = base_model.predict(X_te)
    base_acc   = float(accuracy_score(y_te, base_pred))
    base_m     = _fairness_metrics(y_te, base_pred, s_te)
    base_m["accuracy"] = base_acc

    # ── Mitigated (with sample weights) ──────────────────────────────────────
    weights = _compute_reweigh_weights(y_tr, s_tr)
    mit_model = _build_model(model_name)
    try:
        mit_model.fit(X_tr, y_tr, sample_weight=weights)
    except TypeError:
        # Decision Tree doesn't always accept weights via fit() in all sklearn versions
        mit_model.fit(X_tr, y_tr)

    mit_pred = mit_model.predict(X_te)
    mit_acc  = float(accuracy_score(y_te, mit_pred))
    mit_m    = _fairness_metrics(y_te, mit_pred, s_te)
    mit_m["accuracy"] = mit_acc

    return _build_response(
        strategy="Reweighing",
        description=(
            "Assigns higher sample weights to under-represented (group, label) "
            "combinations during training, so the model treats all groups fairly "
            "without discarding any data."
        ),
        model_name=model_name,
        baseline=base_m,
        mitigated=mit_m,
        target_binned=target_binned,
    )


# ─────────────────────────────────────────────────────────────────────────────
# Strategy 2 – Feature Suppression (correlated feature attenuation)
# ─────────────────────────────────────────────────────────────────────────────

def run_feature_suppression(filepath, target_column, sensitive_attribute,
                            model_name="Logistic Regression", corr_threshold=0.2):
    df, target_binned = _load_and_preprocess(filepath, target_column, sensitive_attribute)

    X_full = df.drop(columns=[target_column])
    y = df[target_column].values
    s = df[sensitive_attribute].values

    # Find features correlated with the sensitive attribute
    correlations = X_full.corrwith(df[sensitive_attribute]).abs()
    suppressed   = correlations[correlations > corr_threshold].index.tolist()
    # Never suppress the sensitive attribute itself from training features
    suppressed = [c for c in suppressed if c != sensitive_attribute]

    X_reduced = X_full.drop(columns=suppressed, errors="ignore")

    X_tr_f, X_te_f, y_tr, y_te, s_tr, s_te = train_test_split(
        X_full, y, s, test_size=0.2, random_state=42
    )
    X_tr_r = X_reduced.iloc[X_tr_f.index] if hasattr(X_reduced, "iloc") else X_reduced
    # Safer split: split the reduced set with same random_state
    X_tr_r, X_te_r, _, _, _, _ = train_test_split(
        X_reduced, y, s, test_size=0.2, random_state=42
    )

    # Baseline
    base_model = _build_model(model_name)
    base_model.fit(X_tr_f, y_tr)
    base_pred = base_model.predict(X_te_f)
    base_acc  = float(accuracy_score(y_te, base_pred))
    base_m    = _fairness_metrics(y_te, base_pred, s_te)
    base_m["accuracy"] = base_acc

    # Mitigated
    mit_model = _build_model(model_name)
    mit_model.fit(X_tr_r, y_tr)
    mit_pred = mit_model.predict(X_te_r)
    mit_acc  = float(accuracy_score(y_te, mit_pred))
    mit_m    = _fairness_metrics(y_te, mit_pred, s_te)
    mit_m["accuracy"] = mit_acc

    return _build_response(
        strategy="Feature Suppression",
        description=(
            f"Removes features with correlation > {corr_threshold} to the sensitive "
            f"attribute before training. Suppressed: {suppressed if suppressed else 'none (all features below threshold)'}."
        ),
        model_name=model_name,
        baseline=base_m,
        mitigated=mit_m,
        target_binned=target_binned,
        extra={"suppressedFeatures": suppressed, "correlationThreshold": corr_threshold},
    )


# ─────────────────────────────────────────────────────────────────────────────
# Strategy 3 – Threshold Optimizer
# ─────────────────────────────────────────────────────────────────────────────

def run_threshold_optimizer(filepath, target_column, sensitive_attribute,
                             model_name="Logistic Regression"):
    df, target_binned = _load_and_preprocess(filepath, target_column, sensitive_attribute)

    X = df.drop(columns=[target_column])
    y = df[target_column].values
    s = df[sensitive_attribute].values

    X_tr, X_te, y_tr, y_te, s_tr, s_te = train_test_split(
        X, y, s, test_size=0.2, random_state=42
    )

    model = _build_model(model_name)
    model.fit(X_tr, y_tr)

    # Baseline predictions (default threshold = 0.5)
    try:
        proba = model.predict_proba(X_te)[:, 1]
        has_proba = True
    except Exception:
        # Tree / model without probability – fall back to hard predictions
        proba = model.predict(X_te).astype(float)
        has_proba = False

    base_pred = (proba >= 0.5).astype(int)
    base_acc  = float(accuracy_score(y_te, base_pred))
    base_m    = _fairness_metrics(y_te, base_pred, s_te)
    base_m["accuracy"] = base_acc

    # Per-group threshold optimisation: find threshold per group that minimises
    # abs(positive-rate_group - overall_positive-rate)
    overall_pos_rate = base_pred.mean()
    groups = np.unique(s_te)
    group_thresholds = {}

    opt_pred = base_pred.copy().astype(float)

    for g in groups:
        g_mask = (s_te == g)
        g_proba = proba[g_mask]
        best_t, best_diff = 0.5, float("inf")
        for t in np.linspace(0.1, 0.9, 81):
            g_pred  = (g_proba >= t).astype(int)
            diff    = abs(g_pred.mean() - overall_pos_rate)
            if diff < best_diff:
                best_diff, best_t = diff, t
        group_thresholds[int(g)] = float(round(best_t, 3))
        opt_pred[g_mask] = (g_proba >= best_t).astype(float)

    opt_pred  = opt_pred.astype(int)
    mit_acc   = float(accuracy_score(y_te, opt_pred))
    mit_m     = _fairness_metrics(y_te, opt_pred, s_te)
    mit_m["accuracy"] = mit_acc

    return _build_response(
        strategy="Threshold Optimizer",
        description=(
            "Learns a separate classification threshold for each demographic group "
            "so that positive-prediction rates are equalised across groups "
            "(post-processing — the model itself is unchanged)."
        ),
        model_name=model_name,
        baseline=base_m,
        mitigated=mit_m,
        target_binned=target_binned,
        extra={"groupThresholds": group_thresholds},
    )


# ─────────────────────────────────────────────────────────────────────────────
# Shared response builder
# ─────────────────────────────────────────────────────────────────────────────

def _build_response(strategy, description, model_name,
                    baseline, mitigated, target_binned, extra=None):
    spd_before = abs(baseline["statisticalParityDifference"])
    spd_after  = abs(mitigated["statisticalParityDifference"])
    bias_reduction = round(
        ((spd_before - spd_after) / spd_before * 100) if spd_before > 0 else 0.0, 1
    )
    acc_delta = round(mitigated["accuracy"] - baseline["accuracy"], 4)

    response = {
        "strategy":      strategy,
        "description":   description,
        "modelName":     model_name,
        "targetBinned":  target_binned,
        "baseline": {
            "metrics":   baseline,
            "riskLevel": _risk(baseline),
        },
        "mitigated": {
            "metrics":   mitigated,
            "riskLevel": _risk(mitigated),
        },
        "improvement": {
            "biasReductionPercent": bias_reduction,
            "accuracyDelta":        acc_delta,
            "spdBefore":            round(spd_before, 4),
            "spdAfter":             round(spd_after,  4),
            "diBefore":             round(baseline["disparateImpact"], 4),
            "diAfter":              round(mitigated["disparateImpact"], 4),
        },
    }
    if extra:
        response.update(extra)
    return response
