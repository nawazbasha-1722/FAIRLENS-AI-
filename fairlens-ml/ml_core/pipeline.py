import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score
import shap

def calculate_fairness_metrics(y_true, y_pred, sensitive_attr):
    """
    Calculate Statistical Parity Difference, Equal Opportunity Difference, Disparate Impact
    """
    df = pd.DataFrame({
        'y_true': y_true,
        'y_pred': y_pred,
        'sensitive_attr': sensitive_attr
    })
    
    # Identify privileged and unprivileged groups (assuming 1 is privileged, 0 is unprivileged for simplicity,
    # or just splitting by majority class vs minority if binary)
    # We will do a generic calculation comparing group 0 vs group 1
    groups = df['sensitive_attr'].unique()
    if len(groups) < 2:
        return {
            "statisticalParityDifference": 0,
            "equalOpportunityDifference": 0,
            "disparateImpact": 1
        }
        
    group_a = groups[0]
    group_b = groups[1]
    
    prob_a = df[df['sensitive_attr'] == group_a]['y_pred'].mean()
    prob_b = df[df['sensitive_attr'] == group_b]['y_pred'].mean()
    
    # Statistical Parity Difference
    spd = prob_a - prob_b
    
    # Disparate Impact
    di = prob_a / prob_b if prob_b != 0 else 0
    
    # Equal Opportunity Difference (True Positive Rate diff)
    tpr_a = df[(df['sensitive_attr'] == group_a) & (df['y_true'] == 1)]['y_pred'].mean()
    tpr_b = df[(df['sensitive_attr'] == group_b) & (df['y_true'] == 1)]['y_pred'].mean()
    eod = tpr_a - tpr_b

    # Handle NaN values explicitly
    return {
        "statisticalParityDifference": 0 if pd.isna(spd) else float(spd),
        "equalOpportunityDifference": 0 if pd.isna(eod) else float(eod),
        "disparateImpact": 1 if pd.isna(di) else float(di)
    }

def run_pipeline(filepath, target_column, sensitive_attribute, models_to_train=None):
    df = pd.read_csv(filepath, skipinitialspace=True)
    df.columns = df.columns.str.strip()
    
    # Basic Preprocessing
    df = df.dropna()

    if target_column not in df.columns or sensitive_attribute not in df.columns:
        raise ValueError(f"Columns not found in dataset. Available columns: {df.columns.tolist()}")

    # ── Continuous target detection ──────────────────────────────────────────
    # Classifiers need discrete labels. If the target is numeric with many
    # unique values (i.e. continuous), auto-bin it into Low / Medium / High.
    target_binned = False
    target_bin_label = None
    if pd.api.types.is_numeric_dtype(df[target_column]):
        n_unique = df[target_column].nunique()
        if n_unique > 10:
            try:
                df[target_column] = pd.qcut(
                    df[target_column], q=3,
                    labels=["Low", "Medium", "High"],
                    duplicates="drop"
                )
                target_binned = True
                target_bin_label = f"Auto-binned '{target_column}' into Low / Medium / High (was continuous, {n_unique} unique values)"
            except Exception as bin_err:
                # Fallback: median split into two classes
                median = df[target_column].median()
                df[target_column] = (df[target_column] >= median).map({True: "High", False: "Low"})
                target_binned = True
                target_bin_label = f"Auto-binned '{target_column}' into Low / High at median={median:.2f}"
    # ────────────────────────────────────────────────────────────────────────

    label_encoders = {}
    for col in df.columns:
        if not pd.api.types.is_numeric_dtype(df[col]):
            le = LabelEncoder()
            df[col] = le.fit_transform(df[col].astype(str))
            label_encoders[col] = le
        
    X = df.drop(columns=[target_column])
    y = df[target_column]
    
    # Keep track of sensitive attribute for metrics
    sensitive_data = df[sensitive_attribute]
    
    X_train, X_test, y_train, y_test, sens_train, sens_test = train_test_split(
        X, y, sensitive_data, test_size=0.2, random_state=42
    )
    
    if not models_to_train:
        models_to_train = ["Logistic Regression", "Random Forest", "Decision Tree"]
        
    model_results = {}
    primary_model = None
    
    for model_name in models_to_train:
        if model_name == "Logistic Regression":
            model = LogisticRegression(max_iter=1000)
        elif model_name == "Random Forest":
            model = RandomForestClassifier(random_state=42)
        elif model_name == "Decision Tree":
            model = DecisionTreeClassifier(random_state=42)
        else:
            continue
            
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        accuracy = accuracy_score(y_test, y_pred)
        
        # Fairness Metrics
        metrics = calculate_fairness_metrics(y_test.values, y_pred, sens_test.values)
        metrics["accuracy"] = float(accuracy)
        
        # Risk Assessment
        risk_level = "Low"
        if abs(metrics["statisticalParityDifference"]) > 0.2 or metrics["disparateImpact"] < 0.8:
            risk_level = "High"
        elif abs(metrics["statisticalParityDifference"]) > 0.1:
            risk_level = "Medium"
            
        # Insights
        insights = []
        if risk_level == "High":
            insights.append(f"Significant bias detected in {model_name} for attribute '{sensitive_attribute}'.")
            insights.append("Consider applying re-weighting or balancing your training classes.")
        else:
            insights.append(f"{model_name} appears to be reasonably fair across the protected attribute.")
            
        # SHAP Values (Explainability) - run only for first model or tree explainer
        importance_dict = {}
        try:
            if isinstance(model, LogisticRegression):
                explainer = shap.LinearExplainer(model, X_train)
                shap_values = explainer.shap_values(X_test)
            else:
                explainer = shap.TreeExplainer(model)
                shap_values = explainer.shap_values(X_test)
                
            if isinstance(shap_values, list):
                shap_values = shap_values[1] if len(shap_values) > 1 else shap_values[0]
                
            # Handle if SHAP values have multiple classes
            if len(shap_values.shape) == 3:
                shap_values = shap_values[:, :, 1] # use positive class
                
            feature_importance = np.abs(shap_values).mean(axis=0)
            importance_dict = {feat: float(np.mean(imp)) for feat, imp in zip(X.columns, feature_importance)}
        except Exception as shap_err:
            print(f"SHAP Error for {model_name}: {shap_err}")
            # Fallback feature importance
            if hasattr(model, 'feature_importances_'):
                importance_dict = {feat: float(imp) for feat, imp in zip(X.columns, model.feature_importances_)}
            elif hasattr(model, 'coef_'):
                importance_dict = {feat: float(np.abs(imp)) for feat, imp in zip(X.columns, model.coef_[0])}
        
        model_results[model_name] = {
            "metrics": metrics,
            "riskLevel": risk_level,
            "insights": insights,
            "featureImportance": importance_dict
        }
        
        if primary_model is None:
            primary_model = model_name

    # Prepare final response with backward compatibility fields
    first_result = model_results.get(primary_model, {})
    
    return {
        "models": model_results,
        "metrics": first_result.get("metrics", {}),
        "riskLevel": first_result.get("riskLevel", "Low"),
        "insights": first_result.get("insights", []),
        "featureImportance": first_result.get("featureImportance", {}),
        "targetBinned": target_binned,
        "targetBinLabel": target_bin_label
    }
