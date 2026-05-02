from flask import Flask, request, jsonify
from flask_cors import CORS
from ml_core.pipeline import run_pipeline
from ml_core.mitigation import (
    run_reweighing,
    run_feature_suppression,
    run_threshold_optimizer,
)
import os
import json

app = Flask(__name__)
CORS(app)


@app.route('/analyze', methods=['POST'])
def analyze():
    if 'dataset' not in request.files:
        return jsonify({"error": "No dataset uploaded"}), 400

    file = request.files['dataset']
    target_column = request.form.get('targetColumn')
    sensitive_attribute = request.form.get('sensitiveAttribute')

    if not target_column or not sensitive_attribute:
        return jsonify({"error": "Target column and sensitive attribute are required"}), 400

    try:
        temp_path = f"temp_{file.filename}"
        file.save(temp_path)

        models_to_train_str = request.form.get('modelsToTrain')
        models_to_train = []
        if models_to_train_str:
            try:
                models_to_train = json.loads(models_to_train_str)
            except Exception:
                models_to_train = [models_to_train_str]

        results = run_pipeline(temp_path, target_column, sensitive_attribute, models_to_train)

        if os.path.exists(temp_path):
            os.remove(temp_path)

        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/mitigate', methods=['POST'])
def mitigate():
    """
    Run a bias-mitigation strategy on an uploaded dataset.

    Form fields:
      dataset            – CSV file
      targetColumn       – name of the label column
      sensitiveAttribute – name of the protected attribute column
      modelName          – one of: Logistic Regression | Random Forest | Decision Tree
      strategy           – one of: reweighing | feature_suppression | threshold_optimizer
    """
    if 'dataset' not in request.files:
        return jsonify({"error": "No dataset uploaded"}), 400

    file = request.files['dataset']
    target_column       = request.form.get('targetColumn')
    sensitive_attribute = request.form.get('sensitiveAttribute')
    model_name          = request.form.get('modelName', 'Logistic Regression')
    strategy            = request.form.get('strategy', 'reweighing')

    if not target_column or not sensitive_attribute:
        return jsonify({"error": "targetColumn and sensitiveAttribute are required"}), 400

    temp_path = f"temp_mit_{file.filename}"
    try:
        file.save(temp_path)

        if strategy == 'reweighing':
            result = run_reweighing(temp_path, target_column, sensitive_attribute, model_name)
        elif strategy == 'feature_suppression':
            corr_threshold = float(request.form.get('corrThreshold', 0.2))
            result = run_feature_suppression(
                temp_path, target_column, sensitive_attribute,
                model_name, corr_threshold
            )
        elif strategy == 'threshold_optimizer':
            result = run_threshold_optimizer(temp_path, target_column, sensitive_attribute, model_name)
        else:
            return jsonify({"error": f"Unknown strategy '{strategy}'. "
                                     "Choose: reweighing | feature_suppression | threshold_optimizer"}), 400

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)


if __name__ == '__main__':
    app.run(debug=True, port=5000)

