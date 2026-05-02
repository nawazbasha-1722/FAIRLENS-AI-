"""
Flask API for AI Ethics & Bias Detection System
Main application file
"""

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import pandas as pd
import numpy as np
from datetime import datetime
import traceback

# Import custom modules
from src.data_processor import DataProcessor
from src.model_trainer import ModelTrainer
from src.bias_detector import BiasDetector
from src.ethics_evaluator import EthicsEvaluator
from src.bias_mitigation import BiasMitigation
from src.report_generator import ReportGenerator

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Configure upload folder
UPLOAD_FOLDER = 'uploads'
MODELS_FOLDER = 'models'
REPORTS_FOLDER = 'reports'

for folder in [UPLOAD_FOLDER, MODELS_FOLDER, REPORTS_FOLDER]:
    os.makedirs(folder, exist_ok=True)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Global variables to store session data
session_data = {
    'processor': None,
    'trainer': None,
    'detector': None,
    'evaluator': None,
    'mitigator': None,
    'data': None,
    'model': None,
    'predictions': None,
    'bias_metrics': None,
    'ethical_report': None
}


@app.route('/')
def home():
    """Home endpoint"""
    return jsonify({
        'message': 'AI Ethics & Bias Detection System API',
        'version': '1.0.0',
        'status': 'running',
        'endpoints': {
            'upload': '/api/upload',
            'preprocess': '/api/preprocess',
            'train': '/api/train',
            'predict': '/api/predict',
            'detect_bias': '/api/detect-bias',
            'evaluate_ethics': '/api/evaluate-ethics',
            'mitigate_bias': '/api/mitigate-bias',
            'generate_report': '/api/generate-report',
            'health': '/api/health'
        }
    })


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    })


@app.route('/api/upload', methods=['POST'])
def upload_dataset():
    """
    Upload and validate dataset
    """
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not file.filename.endswith('.csv'):
            return jsonify({'error': 'Only CSV files are supported'}), 400
        
        # Save file
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
        file.save(filepath)
        
        # Load and validate dataset
        df = pd.read_csv(filepath)
        
        return jsonify({
            'message': 'Dataset uploaded successfully',
            'filename': file.filename,
            'filepath': filepath,
            'rows': len(df),
            'columns': len(df.columns),
            'column_names': df.columns.tolist(),
            'preview': df.head(5).to_dict('records')
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/preprocess', methods=['POST'])
def preprocess_data():
    """
    Preprocess dataset
    """
    try:
        data = request.json
        filepath = data.get('filepath')
        target_column = data.get('target_column')
        sensitive_columns = data.get('sensitive_columns', [])
        categorical_columns = data.get('categorical_columns', [])
        test_size = data.get('test_size', 0.2)
        
        if not filepath or not target_column:
            return jsonify({'error': 'Missing required parameters'}), 400
        
        # Initialize processor
        processor = DataProcessor()
        session_data['processor'] = processor
        
        # Preprocess data
        result = processor.preprocess_pipeline(
            filepath=filepath,
            target_column=target_column,
            sensitive_cols=sensitive_columns,
            categorical_cols=categorical_columns,
            test_size=test_size
        )
        
        session_data['data'] = result
        
        return jsonify({
            'message': 'Data preprocessed successfully',
            'train_samples': len(result['X_train']),
            'test_samples': len(result['X_test']),
            'features': result['feature_names'],
            'sensitive_attributes': result['sensitive_attributes']
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/train', methods=['POST'])
def train_model():
    """
    Train ML model
    """
    try:
        if session_data['data'] is None:
            return jsonify({'error': 'No preprocessed data available. Please preprocess first.'}), 400
        
        data = request.json
        model_type = data.get('model_type', 'logistic')
        model_params = data.get('params', {})
        
        # Initialize trainer
        trainer = ModelTrainer()
        session_data['trainer'] = trainer
        
        # Get preprocessed data
        X_train = session_data['data']['X_train']
        X_test = session_data['data']['X_test']
        y_train = session_data['data']['y_train']
        y_test = session_data['data']['y_test']
        
        # Train model
        result = trainer.train_and_evaluate(
            X_train, X_test, y_train, y_test,
            model_type=model_type,
            **model_params
        )
        
        session_data['model'] = result['model']
        session_data['predictions'] = {
            'train': result['train_predictions'].tolist(),
            'test': result['test_predictions'].tolist()
        }
        
        # Save model
        model_path = os.path.join(MODELS_FOLDER, f'model_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pkl')
        trainer.save_model(model_path)
        
        return jsonify({
            'message': 'Model trained successfully',
            'model_type': result['model_type'],
            'metrics': result['metrics'],
            'model_path': model_path
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/predict', methods=['POST'])
def make_predictions():
    """
    Make predictions on new data
    """
    try:
        if session_data['model'] is None:
            return jsonify({'error': 'No trained model available. Please train first.'}), 400
        
        data = request.json
        features = data.get('features')
        
        if not features:
            return jsonify({'error': 'No features provided'}), 400
        
        # Convert to DataFrame
        X = pd.DataFrame([features])
        
        # Make prediction
        prediction = session_data['trainer'].predict(X)
        prediction_proba = session_data['trainer'].predict_proba(X)
        
        return jsonify({
            'prediction': int(prediction[0]),
            'probability': prediction_proba[0].tolist()
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/detect-bias', methods=['POST'])
def detect_bias():
    """
    Detect bias in model predictions
    """
    try:
        if session_data['data'] is None or session_data['predictions'] is None:
            return jsonify({'error': 'No data or predictions available'}), 400
        
        data = request.json
        sensitive_attributes = data.get('sensitive_attributes', 
                                       session_data['data']['sensitive_attributes'])
        
        # Initialize detector
        detector = BiasDetector()
        session_data['detector'] = detector
        
        # Get test data
        y_test = session_data['data']['y_test']
        y_pred = np.array(session_data['predictions']['test'])
        full_data = session_data['data']['full_data']
        
        # Calculate bias for each sensitive attribute
        bias_results = {}
        
        for attr in sensitive_attributes:
            if attr in full_data.columns:
                # Get sensitive attribute values for test set
                test_indices = session_data['data']['X_test'].index
                sensitive_values = full_data.loc[test_indices, attr].values
                
                # Calculate bias metrics
                result = detector.calculate_all_metrics(
                    y_true=y_test,
                    y_pred=y_pred,
                    sensitive_attribute=sensitive_values,
                    attribute_name=attr
                )
                
                bias_results[attr] = result
        
        session_data['bias_metrics'] = bias_results
        
        return jsonify({
            'message': 'Bias detection completed',
            'bias_metrics': bias_results
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/evaluate-ethics', methods=['POST'])
def evaluate_ethics():
    """
    Evaluate ethical risks
    """
    try:
        if session_data['bias_metrics'] is None:
            return jsonify({'error': 'No bias metrics available. Please detect bias first.'}), 400
        
        # Initialize evaluator
        evaluator = EthicsEvaluator()
        session_data['evaluator'] = evaluator
        
        # Get model info
        model_info = {
            'model_type': session_data['trainer'].model_type if session_data['trainer'] else 'Unknown',
            'training_date': datetime.now().isoformat()
        }
        
        # Generate ethical report
        ethical_report = evaluator.generate_ethical_report(
            bias_metrics=session_data['bias_metrics'],
            model_info=model_info
        )
        
        session_data['ethical_report'] = ethical_report
        
        return jsonify({
            'message': 'Ethical evaluation completed',
            'ethical_report': ethical_report
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/mitigate-bias', methods=['POST'])
def mitigate_bias():
    """
    Apply bias mitigation techniques
    """
    try:
        if session_data['data'] is None:
            return jsonify({'error': 'No data available'}), 400
        
        data = request.json
        technique = data.get('technique', 'resample')
        params = data.get('params', {})
        
        # Initialize mitigator
        mitigator = BiasMitigation()
        session_data['mitigator'] = mitigator
        
        # Get data
        X_train = session_data['data']['X_train']
        y_train = session_data['data']['y_train']
        full_data = session_data['data']['full_data']
        sensitive_attr = data.get('sensitive_attribute')
        
        if not sensitive_attr or sensitive_attr not in full_data.columns:
            return jsonify({'error': 'Invalid sensitive attribute'}), 400
        
        train_indices = X_train.index
        sensitive_values = full_data.loc[train_indices, sensitive_attr].values
        
        result = {}
        
        if technique == 'resample':
            strategy = params.get('strategy', 'oversample')
            X_new, y_new, sensitive_new = mitigator.resample_data(
                X_train, y_train, sensitive_values, strategy=strategy
            )
            result = {
                'technique': 'Data Resampling',
                'strategy': strategy,
                'original_size': len(y_train),
                'new_size': len(y_new)
            }
            
        elif technique == 'reweight':
            weights = mitigator.reweight_samples(X_train, y_train, sensitive_values)
            result = {
                'technique': 'Sample Reweighting',
                'weights_calculated': len(weights)
            }
            
        elif technique == 'mask':
            sensitive_cols = params.get('columns', [sensitive_attr])
            X_masked = mitigator.mask_sensitive_features(X_train, sensitive_cols)
            result = {
                'technique': 'Feature Masking',
                'features_masked': sensitive_cols
            }
        
        # Get mitigation summary
        summary = mitigator.get_mitigation_summary()
        
        return jsonify({
            'message': 'Bias mitigation applied successfully',
            'result': result,
            'summary': summary
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/generate-report', methods=['POST'])
def generate_report():
    """
    Generate PDF compliance report
    """
    try:
        if session_data['ethical_report'] is None or session_data['bias_metrics'] is None:
            return jsonify({'error': 'No ethical evaluation available. Please evaluate first.'}), 400
        
        # Initialize report generator
        generator = ReportGenerator()
        
        # Generate report
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        report_path = os.path.join(REPORTS_FOLDER, f'ethical_report_{timestamp}.pdf')
        
        generator.generate_ethical_report(
            ethical_report=session_data['ethical_report'],
            bias_metrics=session_data['bias_metrics'],
            output_path=report_path
        )
        
        # Generate charts
        charts = generator.create_visualization_charts(
            bias_metrics=session_data['bias_metrics'],
            output_dir=os.path.join(REPORTS_FOLDER, 'charts')
        )
        
        return jsonify({
            'message': 'Report generated successfully',
            'report_path': report_path,
            'charts': charts
        })
    
    except Exception as e:
        return jsonify({'error': str(e), 'traceback': traceback.format_exc()}), 500


@app.route('/api/download-report/<filename>', methods=['GET'])
def download_report(filename):
    """
    Download generated report
    """
    try:
        report_path = os.path.join(REPORTS_FOLDER, filename)
        
        if not os.path.exists(report_path):
            return jsonify({'error': 'Report not found'}), 404
        
        return send_file(report_path, as_attachment=True)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/session-status', methods=['GET'])
def session_status():
    """
    Get current session status
    """
    return jsonify({
        'data_loaded': session_data['data'] is not None,
        'model_trained': session_data['model'] is not None,
        'bias_detected': session_data['bias_metrics'] is not None,
        'ethics_evaluated': session_data['ethical_report'] is not None
    })


@app.route('/api/reset-session', methods=['POST'])
def reset_session():
    """
    Reset session data
    """
    global session_data
    session_data = {
        'processor': None,
        'trainer': None,
        'detector': None,
        'evaluator': None,
        'mitigator': None,
        'data': None,
        'model': None,
        'predictions': None,
        'bias_metrics': None,
        'ethical_report': None
    }
    
    return jsonify({'message': 'Session reset successfully'})


# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    print("\n" + "=" * 60)
    print("🚀 AI ETHICS & BIAS DETECTION SYSTEM")
    print("=" * 60)
    print("Starting Flask API server...")
    print("API Documentation: http://localhost:5000/")
    print("=" * 60 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
