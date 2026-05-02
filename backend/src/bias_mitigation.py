"""
Bias Mitigation Module
Implements techniques to reduce bias in ML models
"""

import numpy as np
import pandas as pd
from sklearn.utils import resample
from collections import Counter


class BiasMitigation:
    """
    Applies various bias mitigation techniques
    """
    
    def __init__(self):
        self.mitigation_history = []
        
    def reweight_samples(self, X, y, sensitive_attribute):
        """
        Reweight samples to balance sensitive groups
        
        Args:
            X: Features
            y: Labels
            sensitive_attribute: Sensitive attribute values
            
        Returns:
            Array: Sample weights
        """
        print("\n⚖️ Applying Sample Reweighting...")
        
        # Calculate weights to balance groups
        unique_groups = np.unique(sensitive_attribute)
        weights = np.ones(len(y))
        
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            group_size = np.sum(group_mask)
            
            # Weight inversely proportional to group size
            weights[group_mask] = len(y) / (len(unique_groups) * group_size)
        
        # Normalize weights
        weights = weights / np.sum(weights) * len(weights)
        
        print(f"✓ Sample weights calculated")
        print(f"  Weight range: [{weights.min():.3f}, {weights.max():.3f}]")
        
        self.mitigation_history.append({
            'technique': 'Sample Reweighting',
            'groups_affected': len(unique_groups)
        })
        
        return weights
    
    def resample_data(self, X, y, sensitive_attribute, strategy='oversample'):
        """
        Resample data to balance sensitive groups
        
        Args:
            X: Features (DataFrame or array)
            y: Labels
            sensitive_attribute: Sensitive attribute values
            strategy: 'oversample', 'undersample', or 'smote'
            
        Returns:
            Tuple: (X_resampled, y_resampled, sensitive_resampled)
        """
        print(f"\n🔄 Applying Data Resampling ({strategy})...")
        
        # Convert to DataFrame if needed
        if not isinstance(X, pd.DataFrame):
            X = pd.DataFrame(X)
        
        # Combine data
        data = X.copy()
        data['target'] = y
        data['sensitive'] = sensitive_attribute
        
        # Get group sizes
        unique_groups = np.unique(sensitive_attribute)
        group_sizes = {group: np.sum(sensitive_attribute == group) for group in unique_groups}
        
        print(f"  Original group sizes: {group_sizes}")
        
        if strategy == 'oversample':
            # Oversample minority groups to match majority
            max_size = max(group_sizes.values())
            
            resampled_dfs = []
            for group in unique_groups:
                group_data = data[data['sensitive'] == group]
                
                if len(group_data) < max_size:
                    # Oversample
                    group_resampled = resample(
                        group_data,
                        n_samples=max_size,
                        replace=True,
                        random_state=42
                    )
                else:
                    group_resampled = group_data
                
                resampled_dfs.append(group_resampled)
            
            data_resampled = pd.concat(resampled_dfs, ignore_index=True)
            
        elif strategy == 'undersample':
            # Undersample majority groups to match minority
            min_size = min(group_sizes.values())
            
            resampled_dfs = []
            for group in unique_groups:
                group_data = data[data['sensitive'] == group]
                
                if len(group_data) > min_size:
                    # Undersample
                    group_resampled = resample(
                        group_data,
                        n_samples=min_size,
                        replace=False,
                        random_state=42
                    )
                else:
                    group_resampled = group_data
                
                resampled_dfs.append(group_resampled)
            
            data_resampled = pd.concat(resampled_dfs, ignore_index=True)
        
        else:
            raise ValueError(f"Unknown strategy: {strategy}")
        
        # Shuffle
        data_resampled = data_resampled.sample(frac=1, random_state=42).reset_index(drop=True)
        
        # Extract components
        y_resampled = data_resampled['target'].values
        sensitive_resampled = data_resampled['sensitive'].values
        X_resampled = data_resampled.drop(columns=['target', 'sensitive'])
        
        # Print new sizes
        new_group_sizes = {group: np.sum(sensitive_resampled == group) for group in unique_groups}
        print(f"  New group sizes: {new_group_sizes}")
        print(f"✓ Data resampled successfully")
        
        self.mitigation_history.append({
            'technique': f'Data Resampling ({strategy})',
            'original_size': len(y),
            'new_size': len(y_resampled)
        })
        
        return X_resampled, y_resampled, sensitive_resampled
    
    def mask_sensitive_features(self, X, sensitive_columns):
        """
        Remove or mask sensitive features from dataset
        
        Args:
            X: Features (DataFrame)
            sensitive_columns: List of sensitive column names
            
        Returns:
            DataFrame: Dataset with masked features
        """
        print("\n🎭 Masking Sensitive Features...")
        
        X_masked = X.copy()
        
        for col in sensitive_columns:
            if col in X_masked.columns:
                X_masked = X_masked.drop(columns=[col])
                print(f"  ✓ Removed: {col}")
        
        print(f"✓ {len(sensitive_columns)} sensitive features masked")
        
        self.mitigation_history.append({
            'technique': 'Feature Masking',
            'features_masked': sensitive_columns
        })
        
        return X_masked
    
    def adjust_decision_threshold(self, y_pred_proba, sensitive_attribute, 
                                  target_parity=0.05):
        """
        Adjust decision thresholds to achieve demographic parity
        
        Args:
            y_pred_proba: Prediction probabilities
            sensitive_attribute: Sensitive attribute values
            target_parity: Target parity difference (default 5%)
            
        Returns:
            Tuple: (adjusted_predictions, thresholds_by_group)
        """
        print("\n🎯 Adjusting Decision Thresholds...")
        
        unique_groups = np.unique(sensitive_attribute)
        thresholds = {}
        
        # Calculate optimal thresholds for each group
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            group_proba = y_pred_proba[group_mask]
            
            # Start with default threshold
            thresholds[str(group)] = 0.5
        
        # Iteratively adjust thresholds to achieve parity
        max_iterations = 100
        for iteration in range(max_iterations):
            # Calculate positive rates with current thresholds
            positive_rates = {}
            for group in unique_groups:
                group_mask = sensitive_attribute == group
                group_proba = y_pred_proba[group_mask]
                threshold = thresholds[str(group)]
                positive_rate = np.mean(group_proba >= threshold)
                positive_rates[str(group)] = positive_rate
            
            # Check if parity achieved
            rates = list(positive_rates.values())
            parity_diff = max(rates) - min(rates)
            
            if parity_diff <= target_parity:
                break
            
            # Adjust thresholds
            avg_rate = np.mean(rates)
            for group in unique_groups:
                if positive_rates[str(group)] > avg_rate:
                    thresholds[str(group)] += 0.01
                else:
                    thresholds[str(group)] -= 0.01
                
                # Keep threshold in valid range
                thresholds[str(group)] = np.clip(thresholds[str(group)], 0.1, 0.9)
        
        # Apply adjusted thresholds
        y_pred_adjusted = np.zeros(len(y_pred_proba), dtype=int)
        for group in unique_groups:
            group_mask = sensitive_attribute == group
            threshold = thresholds[str(group)]
            y_pred_adjusted[group_mask] = (y_pred_proba[group_mask] >= threshold).astype(int)
        
        print(f"✓ Thresholds adjusted after {iteration + 1} iterations")
        print(f"  Thresholds by group: {thresholds}")
        print(f"  Final parity difference: {parity_diff:.4f}")
        
        self.mitigation_history.append({
            'technique': 'Threshold Adjustment',
            'thresholds': thresholds,
            'parity_achieved': parity_diff
        })
        
        return y_pred_adjusted, thresholds
    
    def apply_fairness_constraints(self, model, X_train, y_train, sensitive_attribute,
                                   constraint_type='demographic_parity'):
        """
        Apply fairness constraints during model training
        
        Args:
            model: ML model to train
            X_train: Training features
            y_train: Training labels
            sensitive_attribute: Sensitive attribute values
            constraint_type: Type of fairness constraint
            
        Returns:
            Trained model with fairness constraints
        """
        print(f"\n⚖️ Applying Fairness Constraints ({constraint_type})...")
        
        # Calculate sample weights based on constraint type
        if constraint_type == 'demographic_parity':
            weights = self.reweight_samples(X_train, y_train, sensitive_attribute)
        else:
            weights = None
        
        # Train model with weights
        if hasattr(model, 'fit') and 'sample_weight' in model.fit.__code__.co_varnames:
            model.fit(X_train, y_train, sample_weight=weights)
            print("✓ Model trained with fairness constraints")
        else:
            print("⚠️ Model does not support sample weights, training without constraints")
            model.fit(X_train, y_train)
        
        self.mitigation_history.append({
            'technique': 'Fairness Constraints',
            'constraint_type': constraint_type
        })
        
        return model
    
    def get_mitigation_summary(self):
        """
        Get summary of applied mitigation techniques
        
        Returns:
            Dict: Mitigation summary
        """
        return {
            'techniques_applied': len(self.mitigation_history),
            'history': self.mitigation_history
        }
    
    def recommend_mitigation_strategy(self, bias_metrics, risk_level):
        """
        Recommend mitigation strategy based on bias metrics
        
        Args:
            bias_metrics: Bias metrics from BiasDetector
            risk_level: Risk level from EthicsEvaluator
            
        Returns:
            Dict: Recommended mitigation strategy
        """
        print("\n" + "=" * 60)
        print("💡 BIAS MITIGATION RECOMMENDATIONS")
        print("=" * 60)
        
        recommendations = []
        
        if risk_level == "Low":
            recommendations.append({
                'priority': 'Low',
                'technique': 'Monitoring',
                'description': 'Continue monitoring. No immediate mitigation needed.'
            })
        
        elif risk_level == "Moderate":
            recommendations.extend([
                {
                    'priority': 'Medium',
                    'technique': 'Sample Reweighting',
                    'description': 'Apply sample weights to balance group representation'
                },
                {
                    'priority': 'Medium',
                    'technique': 'Threshold Adjustment',
                    'description': 'Adjust decision thresholds per group'
                }
            ])
        
        else:  # High risk
            recommendations.extend([
                {
                    'priority': 'High',
                    'technique': 'Data Resampling',
                    'description': 'Oversample minority groups or undersample majority'
                },
                {
                    'priority': 'High',
                    'technique': 'Feature Masking',
                    'description': 'Remove sensitive attributes from training'
                },
                {
                    'priority': 'High',
                    'technique': 'Fairness Constraints',
                    'description': 'Apply fairness constraints during training'
                },
                {
                    'priority': 'Critical',
                    'technique': 'Model Retraining',
                    'description': 'Retrain model with balanced dataset'
                }
            ])
        
        print(f"\nRisk Level: {risk_level}")
        print(f"Recommended Techniques: {len(recommendations)}\n")
        
        for i, rec in enumerate(recommendations, 1):
            print(f"{i}. [{rec['priority']}] {rec['technique']}")
            print(f"   {rec['description']}\n")
        
        return {
            'risk_level': risk_level,
            'recommendations': recommendations
        }


# Example usage and testing
if __name__ == "__main__":
    # Create sample data
    np.random.seed(42)
    n_samples = 1000
    
    X = pd.DataFrame({
        'feature1': np.random.randn(n_samples),
        'feature2': np.random.randn(n_samples),
        'feature3': np.random.randn(n_samples)
    })
    
    y = np.random.choice([0, 1], size=n_samples)
    sensitive_attr = np.random.choice([0, 1], size=n_samples, p=[0.3, 0.7])
    
    # Test bias mitigation
    mitigator = BiasMitigation()
    
    print("\n" + "="*60)
    print("Testing Bias Mitigation Techniques")
    print("="*60)
    
    # Test reweighting
    weights = mitigator.reweight_samples(X, y, sensitive_attr)
    
    # Test resampling
    X_resampled, y_resampled, sensitive_resampled = mitigator.resample_data(
        X, y, sensitive_attr, strategy='oversample'
    )
    
    # Test feature masking
    X['sensitive_feature'] = sensitive_attr
    X_masked = mitigator.mask_sensitive_features(X, ['sensitive_feature'])
    
    # Test threshold adjustment
    y_pred_proba = np.random.rand(n_samples)
    y_adjusted, thresholds = mitigator.adjust_decision_threshold(
        y_pred_proba, sensitive_attr
    )
    
    # Get summary
    summary = mitigator.get_mitigation_summary()
    print(f"\n✓ Applied {summary['techniques_applied']} mitigation techniques")
    
    # Test recommendations
    mitigator.recommend_mitigation_strategy({}, "High")
    
    print("\n✓ Bias mitigation test completed successfully!")
