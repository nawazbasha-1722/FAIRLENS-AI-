"""
Bias Detector Module
Calculates fairness metrics and detects bias in ML models
"""

import numpy as np
import pandas as pd
from sklearn.metrics import confusion_matrix


def _make_serializable(obj):
    """Recursively convert numpy types to native Python types for JSON serialization."""
    if isinstance(obj, dict):
        return {k: _make_serializable(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [_make_serializable(v) for v in obj]
    elif isinstance(obj, np.integer):
        return int(obj)
    elif isinstance(obj, np.floating):
        return float(obj)
    elif isinstance(obj, np.bool_):
        return bool(obj)
    elif isinstance(obj, np.ndarray):
        return obj.tolist()
    return obj


class BiasDetector:
    """
    Detects and quantifies bias in ML model predictions
    """
    
    def __init__(self):
        self.bias_metrics = {}
        self.group_metrics = {}
        
    def calculate_demographic_parity(self, y_pred, sensitive_attribute):
        """
        Calculate Demographic Parity
        Measures if positive prediction rates are equal across groups
        
        Formula: P(Ŷ=1|A=0) = P(Ŷ=1|A=1)
        
        Args:
            y_pred: Model predictions
            sensitive_attribute: Sensitive attribute values
            
        Returns:
            Dict: Demographic parity metrics
        """
        print("\n📊 Calculating Demographic Parity...")
        
        unique_groups = np.unique(sensitive_attribute)
        positive_rates = {}
        
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            group_predictions = y_pred[group_mask]
            positive_rate = np.mean(group_predictions)
            positive_rates[str(group)] = positive_rate
        
        # Calculate parity difference
        rates = list(positive_rates.values())
        parity_difference = max(rates) - min(rates)
        parity_ratio = min(rates) / max(rates) if max(rates) > 0 else 0
        
        result = {
            'metric': 'Demographic Parity',
            'positive_rates': positive_rates,
            'parity_difference': parity_difference,
            'parity_ratio': parity_ratio,
            'is_fair': parity_difference < 0.1,  # 10% threshold
            'bias_percentage': parity_difference * 100
        }
        
        print(f"  Positive Rates by Group: {positive_rates}")
        print(f"  Parity Difference: {parity_difference:.4f}")
        print(f"  Parity Ratio: {parity_ratio:.4f}")
        print(f"  Fair: {'✓ Yes' if result['is_fair'] else '✗ No'}")
        
        return result
    
    def calculate_equal_opportunity(self, y_true, y_pred, sensitive_attribute):
        """
        Calculate Equal Opportunity
        Measures if true positive rates are equal across groups
        
        Formula: TPR(A=0) = TPR(A=1)
        
        Args:
            y_true: True labels
            y_pred: Model predictions
            sensitive_attribute: Sensitive attribute values
            
        Returns:
            Dict: Equal opportunity metrics
        """
        print("\n📊 Calculating Equal Opportunity...")
        
        unique_groups = np.unique(sensitive_attribute)
        tpr_by_group = {}
        
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            y_true_group = y_true[group_mask]
            y_pred_group = y_pred[group_mask]
            
            # Calculate TPR (True Positive Rate)
            true_positives = np.sum((y_true_group == 1) & (y_pred_group == 1))
            actual_positives = np.sum(y_true_group == 1)
            
            tpr = true_positives / actual_positives if actual_positives > 0 else 0
            tpr_by_group[str(group)] = tpr
        
        # Calculate opportunity difference
        tprs = list(tpr_by_group.values())
        opportunity_difference = max(tprs) - min(tprs)
        opportunity_ratio = min(tprs) / max(tprs) if max(tprs) > 0 else 0
        
        result = {
            'metric': 'Equal Opportunity',
            'tpr_by_group': tpr_by_group,
            'opportunity_difference': opportunity_difference,
            'opportunity_ratio': opportunity_ratio,
            'is_fair': opportunity_difference < 0.1,  # 10% threshold
            'bias_percentage': opportunity_difference * 100
        }
        
        print(f"  TPR by Group: {tpr_by_group}")
        print(f"  Opportunity Difference: {opportunity_difference:.4f}")
        print(f"  Opportunity Ratio: {opportunity_ratio:.4f}")
        print(f"  Fair: {'✓ Yes' if result['is_fair'] else '✗ No'}")
        
        return result
    
    def calculate_disparate_impact(self, y_pred, sensitive_attribute):
        """
        Calculate Disparate Impact
        Ratio of positive outcomes between groups
        
        Formula: DI = P(Ŷ=1|A=0) / P(Ŷ=1|A=1)
        
        Args:
            y_pred: Model predictions
            sensitive_attribute: Sensitive attribute values
            
        Returns:
            Dict: Disparate impact metrics
        """
        print("\n📊 Calculating Disparate Impact...")
        
        unique_groups = np.unique(sensitive_attribute)
        
        if len(unique_groups) != 2:
            print("⚠️ Disparate Impact typically calculated for binary sensitive attributes")
        
        positive_rates = {}
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            group_predictions = y_pred[group_mask]
            positive_rate = np.mean(group_predictions)
            positive_rates[str(group)] = positive_rate
        
        # Calculate disparate impact ratio
        rates = list(positive_rates.values())
        disparate_impact = min(rates) / max(rates) if max(rates) > 0 else 0
        
        # Interpretation
        if disparate_impact < 0.8:
            interpretation = "Significant Bias (Adverse Impact)"
            is_fair = False
        elif 0.8 <= disparate_impact <= 1.25:
            interpretation = "Acceptable (No Significant Bias)"
            is_fair = True
        else:
            interpretation = "Reverse Bias"
            is_fair = False
        
        result = {
            'metric': 'Disparate Impact',
            'positive_rates': positive_rates,
            'disparate_impact_ratio': disparate_impact,
            'interpretation': interpretation,
            'is_fair': is_fair,
            'bias_percentage': abs(1 - disparate_impact) * 100
        }
        
        print(f"  Positive Rates: {positive_rates}")
        print(f"  Disparate Impact Ratio: {disparate_impact:.4f}")
        print(f"  Interpretation: {interpretation}")
        print(f"  Fair: {'✓ Yes' if is_fair else '✗ No'}")
        
        return result
    
    def calculate_equalized_odds(self, y_true, y_pred, sensitive_attribute):
        """
        Calculate Equalized Odds
        Measures if TPR and FPR are equal across groups
        
        Args:
            y_true: True labels
            y_pred: Model predictions
            sensitive_attribute: Sensitive attribute values
            
        Returns:
            Dict: Equalized odds metrics
        """
        print("\n📊 Calculating Equalized Odds...")
        
        unique_groups = np.unique(sensitive_attribute)
        metrics_by_group = {}
        
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            y_true_group = y_true[group_mask]
            y_pred_group = y_pred[group_mask]
            
            # Calculate TPR and FPR
            tn, fp, fn, tp = confusion_matrix(y_true_group, y_pred_group, labels=[0, 1]).ravel()
            
            tpr = tp / (tp + fn) if (tp + fn) > 0 else 0
            fpr = fp / (fp + tn) if (fp + tn) > 0 else 0
            
            metrics_by_group[str(group)] = {
                'tpr': tpr,
                'fpr': fpr
            }
        
        # Calculate differences
        tprs = [m['tpr'] for m in metrics_by_group.values()]
        fprs = [m['fpr'] for m in metrics_by_group.values()]
        
        tpr_difference = max(tprs) - min(tprs)
        fpr_difference = max(fprs) - min(fprs)
        
        result = {
            'metric': 'Equalized Odds',
            'metrics_by_group': metrics_by_group,
            'tpr_difference': tpr_difference,
            'fpr_difference': fpr_difference,
            'is_fair': (tpr_difference < 0.1) and (fpr_difference < 0.1),
            'bias_percentage': max(tpr_difference, fpr_difference) * 100
        }
        
        print(f"  Metrics by Group: {metrics_by_group}")
        print(f"  TPR Difference: {tpr_difference:.4f}")
        print(f"  FPR Difference: {fpr_difference:.4f}")
        print(f"  Fair: {'✓ Yes' if result['is_fair'] else '✗ No'}")
        
        return result
    
    def calculate_all_metrics(self, y_true, y_pred, sensitive_attribute, 
                             attribute_name='sensitive_attr'):
        """
        Calculate all bias metrics
        
        Args:
            y_true: True labels
            y_pred: Model predictions
            sensitive_attribute: Sensitive attribute values
            attribute_name: Name of the sensitive attribute
            
        Returns:
            Dict: All bias metrics
        """
        print("\n" + "=" * 60)
        print(f"🔍 BIAS DETECTION ANALYSIS - {attribute_name}")
        print("=" * 60)
        
        # Convert to numpy arrays
        y_true = np.array(y_true)
        y_pred = np.array(y_pred)
        sensitive_attribute = np.array(sensitive_attribute)
        
        # Calculate all metrics
        demographic_parity = self.calculate_demographic_parity(y_pred, sensitive_attribute)
        equal_opportunity = self.calculate_equal_opportunity(y_true, y_pred, sensitive_attribute)
        disparate_impact = self.calculate_disparate_impact(y_pred, sensitive_attribute)
        equalized_odds = self.calculate_equalized_odds(y_true, y_pred, sensitive_attribute)
        
        # Overall bias assessment
        bias_scores = [
            demographic_parity['bias_percentage'],
            equal_opportunity['bias_percentage'],
            disparate_impact['bias_percentage'],
            equalized_odds['bias_percentage']
        ]
        
        average_bias = np.mean(bias_scores)
        max_bias = np.max(bias_scores)
        
        overall_fair = all([
            demographic_parity['is_fair'],
            equal_opportunity['is_fair'],
            disparate_impact['is_fair'],
            equalized_odds['is_fair']
        ])
        
        result = {
            'attribute_name': attribute_name,
            'demographic_parity': demographic_parity,
            'equal_opportunity': equal_opportunity,
            'disparate_impact': disparate_impact,
            'equalized_odds': equalized_odds,
            'summary': {
                'average_bias_percentage': average_bias,
                'max_bias_percentage': max_bias,
                'overall_fair': overall_fair,
                'metrics_passed': sum([
                    demographic_parity['is_fair'],
                    equal_opportunity['is_fair'],
                    disparate_impact['is_fair'],
                    equalized_odds['is_fair']
                ])
            }
        }
        
        print("\n" + "=" * 60)
        print("📈 BIAS DETECTION SUMMARY")
        print("=" * 60)
        print(f"Average Bias: {average_bias:.2f}%")
        print(f"Maximum Bias: {max_bias:.2f}%")
        print(f"Metrics Passed: {result['summary']['metrics_passed']}/4")
        print(f"Overall Fair: {'✓ Yes' if overall_fair else '✗ No'}")
        print("=" * 60)
        
        result = _make_serializable(result)
        self.bias_metrics[attribute_name] = result
        return result
    
    def get_bias_report(self):
        """
        Generate comprehensive bias report
        
        Returns:
            Dict: Complete bias analysis report
        """
        return {
            'bias_metrics': self.bias_metrics,
            'timestamp': pd.Timestamp.now().isoformat()
        }


# Example usage and testing
if __name__ == "__main__":
    # Create sample data
    np.random.seed(42)
    n_samples = 1000
    
    # Simulate biased predictions
    sensitive_attr = np.random.choice([0, 1], size=n_samples)
    y_true = np.random.choice([0, 1], size=n_samples)
    
    # Create biased predictions (group 0 has lower positive rate)
    y_pred = y_true.copy()
    bias_mask = (sensitive_attr == 0) & (y_pred == 1)
    y_pred[bias_mask] = np.random.choice([0, 1], size=np.sum(bias_mask), p=[0.3, 0.7])
    
    # Test bias detector
    detector = BiasDetector()
    
    results = detector.calculate_all_metrics(
        y_true=y_true,
        y_pred=y_pred,
        sensitive_attribute=sensitive_attr,
        attribute_name='gender'
    )
    
    print("\n✓ Bias detection test completed successfully!")
