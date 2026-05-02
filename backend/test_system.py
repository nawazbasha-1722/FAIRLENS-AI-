"""
Test Script for AI Ethics & Bias Detection System
Runs a complete end-to-end test of all modules
"""

import sys
import os

# Add src to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

from data_processor import DataProcessor
from model_trainer import ModelTrainer
from bias_detector import BiasDetector
from ethics_evaluator import EthicsEvaluator
from bias_mitigation import BiasMitigation
from report_generator import ReportGenerator


def print_section(title):
    """Print formatted section header"""
    print("\n" + "=" * 70)
    print(f"  {title}")
    print("=" * 70)


def test_data_processing():
    """Test data processing module"""
    print_section("TEST 1: DATA PROCESSING")
    
    processor = DataProcessor()
    
    # Test with student performance dataset
    result = processor.preprocess_pipeline(
        filepath='datasets/sample_student_performance.csv',
        target_column='admitted',
        sensitive_cols=['gender', 'region'],
        categorical_cols=['gender', 'region', 'family_income', 'extracurricular'],
        test_size=0.2
    )
    
    print("\n✅ Data processing test PASSED")
    return result


def test_model_training(data):
    """Test model training module"""
    print_section("TEST 2: MODEL TRAINING")
    
    trainer = ModelTrainer()
    
    # Test Logistic Regression
    result = trainer.train_and_evaluate(
        X_train=data['X_train'],
        X_test=data['X_test'],
        y_train=data['y_train'],
        y_test=data['y_test'],
        model_type='logistic'
    )
    
    print("\n✅ Model training test PASSED")
    return result, trainer


def test_bias_detection(data, model_result, trainer):
    """Test bias detection module"""
    print_section("TEST 3: BIAS DETECTION")
    
    detector = BiasDetector()
    
    # Get predictions
    y_test = data['y_test']
    y_pred = model_result['test_predictions']
    
    # Test bias detection for each sensitive attribute
    bias_results = {}
    
    for attr in data['sensitive_attributes']:
        if attr in data['full_data'].columns:
            test_indices = data['X_test'].index
            sensitive_values = data['full_data'].loc[test_indices, attr].values
            
            result = detector.calculate_all_metrics(
                y_true=y_test,
                y_pred=y_pred,
                sensitive_attribute=sensitive_values,
                attribute_name=attr
            )
            
            bias_results[attr] = result
    
    print("\n✅ Bias detection test PASSED")
    return bias_results


def test_ethics_evaluation(bias_results):
    """Test ethics evaluation module"""
    print_section("TEST 4: ETHICS EVALUATION")
    
    evaluator = EthicsEvaluator()
    
    model_info = {
        'model_type': 'Logistic Regression',
        'training_date': '2024-01-15'
    }
    
    ethical_report = evaluator.generate_ethical_report(
        bias_metrics=bias_results,
        model_info=model_info
    )
    
    evaluator.print_summary(ethical_report)
    
    print("\n✅ Ethics evaluation test PASSED")
    return ethical_report


def test_bias_mitigation(data):
    """Test bias mitigation module"""
    print_section("TEST 5: BIAS MITIGATION")
    
    mitigator = BiasMitigation()
    
    X_train = data['X_train']
    y_train = data['y_train']
    full_data = data['full_data']
    
    # Get sensitive attribute
    sensitive_attr = data['sensitive_attributes'][0]
    train_indices = X_train.index
    sensitive_values = full_data.loc[train_indices, sensitive_attr].values
    
    # Test resampling
    print("\n📊 Testing Data Resampling...")
    X_resampled, y_resampled, sensitive_resampled = mitigator.resample_data(
        X_train, y_train, sensitive_values, strategy='oversample'
    )
    
    # Test reweighting
    print("\n📊 Testing Sample Reweighting...")
    weights = mitigator.reweight_samples(X_train, y_train, sensitive_values)
    
    # Test threshold adjustment
    print("\n📊 Testing Threshold Adjustment...")
    import numpy as np
    y_pred_proba = np.random.rand(len(y_train))
    y_adjusted, thresholds = mitigator.adjust_decision_threshold(
        y_pred_proba, sensitive_values
    )
    
    # Get recommendations
    mitigator.recommend_mitigation_strategy(bias_results={}, risk_level="Moderate")
    
    print("\n✅ Bias mitigation test PASSED")
    return mitigator


def test_report_generation(ethical_report, bias_results):
    """Test report generation module"""
    print_section("TEST 6: REPORT GENERATION")
    
    generator = ReportGenerator()
    
    # Generate PDF report
    report_path = generator.generate_ethical_report(
        ethical_report=ethical_report,
        bias_metrics=bias_results,
        output_path='reports/test_ethical_report.pdf'
    )
    
    # Generate charts
    charts = generator.create_visualization_charts(
        bias_metrics=bias_results,
        output_dir='reports/charts'
    )
    
    print(f"\n📄 Report generated: {report_path}")
    print(f"📊 Charts generated: {len(charts)}")
    
    print("\n✅ Report generation test PASSED")
    return report_path


def run_all_tests():
    """Run all tests"""
    print("\n" + "=" * 70)
    print("  🚀 AI ETHICS & BIAS DETECTION SYSTEM - COMPREHENSIVE TEST")
    print("=" * 70)
    
    try:
        # Test 1: Data Processing
        data = test_data_processing()
        
        # Test 2: Model Training
        model_result, trainer = test_model_training(data)
        
        # Test 3: Bias Detection
        bias_results = test_bias_detection(data, model_result, trainer)
        
        # Test 4: Ethics Evaluation
        ethical_report = test_ethics_evaluation(bias_results)
        
        # Test 5: Bias Mitigation
        mitigator = test_bias_mitigation(data)
        
        # Test 6: Report Generation
        report_path = test_report_generation(ethical_report, bias_results)
        
        # Final Summary
        print_section("TEST SUMMARY")
        print("\n✅ ALL TESTS PASSED SUCCESSFULLY!")
        print("\n📋 Test Results:")
        print(f"  ✓ Data Processing: PASSED")
        print(f"  ✓ Model Training: PASSED")
        print(f"  ✓ Bias Detection: PASSED")
        print(f"  ✓ Ethics Evaluation: PASSED")
        print(f"  ✓ Bias Mitigation: PASSED")
        print(f"  ✓ Report Generation: PASSED")
        print("\n" + "=" * 70)
        print("  🎉 SYSTEM IS READY FOR USE!")
        print("=" * 70 + "\n")
        
        return True
        
    except Exception as e:
        print("\n" + "=" * 70)
        print("  ❌ TEST FAILED")
        print("=" * 70)
        print(f"\nError: {str(e)}")
        import traceback
        print("\nTraceback:")
        print(traceback.format_exc())
        return False


if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)
