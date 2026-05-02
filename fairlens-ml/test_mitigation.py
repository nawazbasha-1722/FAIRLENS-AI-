import os
from ml_core.mitigation import run_reweighing, run_feature_suppression, run_threshold_optimizer

BASE = os.path.dirname(os.path.abspath(__file__))
pollution = os.path.join(BASE, "temp_pollution_dataset.csv")
traffic   = os.path.join(BASE, "temp_traffic_dataset.csv")

print("=== Reweighing ===")
r = run_reweighing(traffic, "congestion_level", "location", "Logistic Regression")
print("  Bias reduction:", r["improvement"]["biasReductionPercent"], "%")
print("  Risk:", r["baseline"]["riskLevel"], "->", r["mitigated"]["riskLevel"])

print("=== Feature Suppression ===")
r2 = run_feature_suppression(traffic, "congestion_level", "location", "Random Forest")
print("  Suppressed features:", r2["suppressedFeatures"])
print("  Bias reduction:", r2["improvement"]["biasReductionPercent"], "%")

print("=== Threshold Optimizer ===")
r3 = run_threshold_optimizer(traffic, "congestion_level", "location", "Logistic Regression")
print("  Group thresholds:", r3["groupThresholds"])
print("  Bias reduction:", r3["improvement"]["biasReductionPercent"], "%")

print("ALL PASSED")
