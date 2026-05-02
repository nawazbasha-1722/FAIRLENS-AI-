"""
Model Trainer Module
Handles ML model training, prediction, and evaluation
"""

import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, 
    f1_score, confusion_matrix, classification_report
)
from sklearn.preprocessing import LabelEncoder
import joblib
import os


class ModelTrainer:
    """
    Trains and evaluates machine learning models
    """
    
    def __init__(self):
        self.model = None
        self.model_type = None
        self.predictions = None
        self.metrics = {}
        
    def train_logistic_regression(self, X_train, y_train, **kwargs):
        """
        Train Logistic Regression model
        
        Args:
            X_train: Training features
            y_train: Training labels
            **kwargs: Additional parameters for LogisticRegression
            
        Returns:
            Trained model
        """
        print("\n🎯 Training Logistic Regression Model...")
        
        self.model = LogisticRegression(
            max_iter=1000,
            random_state=42,
            **kwargs
        )
        
        self.model.fit(X_train, y_train)
        self.model_type = "Logistic Regression"
        
        print("✓ Logistic Regression model trained successfully")
        return self.model
    
    def train_decision_tree(self, X_train, y_train, **kwargs):
        """
        Train Decision Tree model
        
        Args:
            X_train: Training features
            y_train: Training labels
            **kwargs: Additional parameters for DecisionTreeClassifier
            
        Returns:
            Trained model
        """
        print("\n🌳 Training Decision Tree Model...")
        
        self.model = DecisionTreeClassifier(
            random_state=42,
            max_depth=kwargs.get('max_depth', 10),
            min_samples_split=kwargs.get('min_samples_split', 5),
            **{k: v for k, v in kwargs.items() if k not in ['max_depth', 'min_samples_split']}
        )
        
        self.model.fit(X_train, y_train)
        self.model_type = "Decision Tree"
        
        print("✓ Decision Tree model trained successfully")
        return self.model
    
    def train_random_forest(self, X_train, y_train, **kwargs):
        """
        Train Random Forest model
        
        Args:
            X_train: Training features
            y_train: Training labels
            **kwargs: Additional parameters for RandomForestClassifier
            
        Returns:
            Trained model
        """
        print("\n🌲 Training Random Forest Model...")
        
        self.model = RandomForestClassifier(
            n_estimators=kwargs.get('n_estimators', 100),
            random_state=42,
            max_depth=kwargs.get('max_depth', 10),
            **{k: v for k, v in kwargs.items() if k not in ['n_estimators', 'max_depth']}
        )
        
        self.model.fit(X_train, y_train)
        self.model_type = "Random Forest"
        
        print("✓ Random Forest model trained successfully")
        return self.model
    
    def predict(self, X):
        """
        Generate predictions
        
        Args:
            X: Features to predict
            
        Returns:
            Array: Predictions
        """
        if self.model is None:
            raise ValueError("Model not trained yet. Please train a model first.")
        
        self.predictions = self.model.predict(X)
        return self.predictions
    
    def predict_proba(self, X):
        """
        Generate probability predictions
        
        Args:
            X: Features to predict
            
        Returns:
            Array: Prediction probabilities
        """
        if self.model is None:
            raise ValueError("Model not trained yet. Please train a model first.")
        
        return self.model.predict_proba(X)
    
    def evaluate_model(self, X_test, y_test):
        """
        Evaluate model performance
        
        Args:
            X_test: Test features
            y_test: True labels
            
        Returns:
            Dict: Evaluation metrics
        """
        print("\n📊 Evaluating Model Performance...")
        
        y_pred = self.predict(X_test)
        
        # Calculate metrics
        self.metrics = {
            'accuracy': accuracy_score(y_test, y_pred),
            'precision': precision_score(y_test, y_pred, average='weighted', zero_division=0),
            'recall': recall_score(y_test, y_pred, average='weighted', zero_division=0),
            'f1_score': f1_score(y_test, y_pred, average='weighted', zero_division=0),
            'confusion_matrix': confusion_matrix(y_test, y_pred).tolist()
        }
        
        print(f"\n{'='*50}")
        print(f"📈 MODEL PERFORMANCE METRICS ({self.model_type})")
        print(f"{'='*50}")
        print(f"Accuracy:  {self.metrics['accuracy']:.4f}")
        print(f"Precision: {self.metrics['precision']:.4f}")
        print(f"Recall:    {self.metrics['recall']:.4f}")
        print(f"F1-Score:  {self.metrics['f1_score']:.4f}")
        print(f"{'='*50}")
        
        # Detailed classification report
        print("\n📋 Detailed Classification Report:")
        print(classification_report(y_test, y_pred, zero_division=0))
        
        return self.metrics
    
    def get_feature_importance(self, feature_names):
        """
        Get feature importance (for tree-based models)
        
        Args:
            feature_names: List of feature names
            
        Returns:
            DataFrame: Feature importance scores
        """
        if self.model_type in ["Decision Tree", "Random Forest"]:
            importance = self.model.feature_importances_
            feature_importance_df = pd.DataFrame({
                'feature': feature_names,
                'importance': importance
            }).sort_values('importance', ascending=False)
            
            print("\n🔍 Feature Importance:")
            print(feature_importance_df.to_string(index=False))
            
            return feature_importance_df
        else:
            print("⚠️ Feature importance only available for tree-based models")
            return None
    
    def save_model(self, filepath='models/trained_model.pkl'):
        """
        Save trained model to disk
        
        Args:
            filepath: Path to save model
        """
        if self.model is None:
            raise ValueError("No model to save. Please train a model first.")
        
        # Create directory if it doesn't exist
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        joblib.dump(self.model, filepath)
        print(f"✓ Model saved to: {filepath}")
    
    def load_model(self, filepath):
        """
        Load trained model from disk
        
        Args:
            filepath: Path to model file
            
        Returns:
            Loaded model
        """
        self.model = joblib.load(filepath)
        print(f"✓ Model loaded from: {filepath}")
        return self.model
    
    def train_and_evaluate(self, X_train, X_test, y_train, y_test, 
                          model_type='logistic', **kwargs):
        """
        Complete training and evaluation pipeline
        
        Args:
            X_train: Training features
            X_test: Test features
            y_train: Training labels
            y_test: Test labels
            model_type: 'logistic', 'decision_tree', or 'random_forest'
            **kwargs: Additional model parameters
            
        Returns:
            Dict: Training results
        """
        print("=" * 60)
        print("🚀 STARTING MODEL TRAINING PIPELINE")
        print("=" * 60)
        
        # Train model based on type
        if model_type.lower() == 'logistic':
            self.train_logistic_regression(X_train, y_train, **kwargs)
        elif model_type.lower() == 'decision_tree':
            self.train_decision_tree(X_train, y_train, **kwargs)
        elif model_type.lower() == 'random_forest':
            self.train_random_forest(X_train, y_train, **kwargs)
        else:
            raise ValueError(f"Unknown model type: {model_type}")
        
        # Evaluate model
        metrics = self.evaluate_model(X_test, y_test)
        
        # Get predictions
        train_predictions = self.predict(X_train)
        test_predictions = self.predict(X_test)
        
        print("\n" + "=" * 60)
        print("✅ MODEL TRAINING COMPLETED SUCCESSFULLY")
        print("=" * 60)
        
        return {
            'model': self.model,
            'model_type': self.model_type,
            'metrics': metrics,
            'train_predictions': train_predictions,
            'test_predictions': test_predictions
        }


# Example usage and testing
if __name__ == "__main__":
    # Create sample data
    from sklearn.datasets import make_classification
    
    X, y = make_classification(
        n_samples=1000,
        n_features=10,
        n_informative=8,
        n_redundant=2,
        random_state=42
    )
    
    # Split data
    from sklearn.model_selection import train_test_split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Test model trainer
    trainer = ModelTrainer()
    
    print("\n" + "="*60)
    print("Testing Logistic Regression")
    print("="*60)
    result_lr = trainer.train_and_evaluate(
        X_train, X_test, y_train, y_test,
        model_type='logistic'
    )
    
    print("\n" + "="*60)
    print("Testing Decision Tree")
    print("="*60)
    trainer2 = ModelTrainer()
    result_dt = trainer2.train_and_evaluate(
        X_train, X_test, y_train, y_test,
        model_type='decision_tree',
        max_depth=5
    )
    
    # Test feature importance
    feature_names = [f'feature_{i}' for i in range(10)]
    trainer2.get_feature_importance(feature_names)
    
    print("\n✓ All tests completed successfully!")
