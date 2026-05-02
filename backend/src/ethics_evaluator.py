"""
Ethics Evaluator Module
Evaluates ethical risks and assigns risk scores
"""

import numpy as np
import pandas as pd


class EthicsEvaluator:
    """
    Evaluates ethical risks in AI/ML systems
    """
    
    def __init__(self):
        self.risk_thresholds = {
            'low': 5.0,      # < 5% bias
            'moderate': 15.0  # 5-15% bias
            # > 15% is high risk
        }
        self.ethical_scores = {}
        
    def calculate_risk_score(self, bias_metrics):
        """
        Calculate ethical risk score based on bias metrics
        
        Args:
            bias_metrics: Dictionary of bias metrics from BiasDetector
            
        Returns:
            Dict: Risk assessment
        """
        print("\n" + "=" * 60)
        print("🛡️ ETHICAL RISK EVALUATION")
        print("=" * 60)
        
        # Extract bias percentages from all metrics
        bias_scores = []
        metric_details = []
        
        for attr_name, metrics in bias_metrics.items():
            print(f"\n📊 Analyzing: {attr_name}")
            
            # Demographic Parity
            dp_bias = metrics['demographic_parity']['bias_percentage']
            bias_scores.append(dp_bias)
            metric_details.append({
                'attribute': attr_name,
                'metric': 'Demographic Parity',
                'bias_percentage': dp_bias,
                'is_fair': metrics['demographic_parity']['is_fair']
            })
            print(f"  Demographic Parity Bias: {dp_bias:.2f}%")
            
            # Equal Opportunity
            eo_bias = metrics['equal_opportunity']['bias_percentage']
            bias_scores.append(eo_bias)
            metric_details.append({
                'attribute': attr_name,
                'metric': 'Equal Opportunity',
                'bias_percentage': eo_bias,
                'is_fair': metrics['equal_opportunity']['is_fair']
            })
            print(f"  Equal Opportunity Bias: {eo_bias:.2f}%")
            
            # Disparate Impact
            di_bias = metrics['disparate_impact']['bias_percentage']
            bias_scores.append(di_bias)
            metric_details.append({
                'attribute': attr_name,
                'metric': 'Disparate Impact',
                'bias_percentage': di_bias,
                'is_fair': metrics['disparate_impact']['is_fair']
            })
            print(f"  Disparate Impact Bias: {di_bias:.2f}%")
            
            # Equalized Odds
            eq_bias = metrics['equalized_odds']['bias_percentage']
            bias_scores.append(eq_bias)
            metric_details.append({
                'attribute': attr_name,
                'metric': 'Equalized Odds',
                'bias_percentage': eq_bias,
                'is_fair': metrics['equalized_odds']['is_fair']
            })
            print(f"  Equalized Odds Bias: {eq_bias:.2f}%")
        
        # Calculate aggregate scores
        average_bias = np.mean(bias_scores)
        max_bias = np.max(bias_scores)
        min_bias = np.min(bias_scores)
        
        # Determine risk level
        risk_level = self._classify_risk_level(max_bias)
        
        # Calculate ethical compliance score (0-100)
        # Higher score = more ethical/fair
        ethical_score = max(0, 100 - max_bias)
        
        # Count metrics passed
        metrics_passed = sum(1 for m in metric_details if m['is_fair'])
        total_metrics = len(metric_details)
        
        result = {
            'average_bias_percentage': round(average_bias, 2),
            'max_bias_percentage': round(max_bias, 2),
            'min_bias_percentage': round(min_bias, 2),
            'risk_level': risk_level,
            'ethical_score': round(ethical_score, 2),
            'metrics_passed': metrics_passed,
            'total_metrics': total_metrics,
            'compliance_rate': round((metrics_passed / total_metrics) * 100, 2),
            'metric_details': metric_details,
            'risk_classification': self._get_risk_classification(risk_level),
            'recommendations': self._generate_recommendations(risk_level, max_bias)
        }
        
        print("\n" + "=" * 60)
        print("📈 ETHICAL RISK ASSESSMENT RESULTS")
        print("=" * 60)
        print(f"Average Bias: {average_bias:.2f}%")
        print(f"Maximum Bias: {max_bias:.2f}%")
        print(f"Risk Level: {risk_level}")
        print(f"Ethical Score: {ethical_score:.2f}/100")
        print(f"Compliance Rate: {result['compliance_rate']:.2f}%")
        print(f"Metrics Passed: {metrics_passed}/{total_metrics}")
        print("=" * 60)
        
        return result
    
    def _classify_risk_level(self, max_bias):
        """
        Classify risk level based on maximum bias
        
        Args:
            max_bias: Maximum bias percentage
            
        Returns:
            str: Risk level (Low, Moderate, High)
        """
        if max_bias < self.risk_thresholds['low']:
            return "Low"
        elif max_bias < self.risk_thresholds['moderate']:
            return "Moderate"
        else:
            return "High"
    
    def _get_risk_classification(self, risk_level):
        """
        Get detailed risk classification information
        
        Args:
            risk_level: Risk level string
            
        Returns:
            Dict: Risk classification details
        """
        classifications = {
            "Low": {
                "emoji": "🟢",
                "description": "Minimal ethical concerns. System demonstrates fair treatment across groups.",
                "action_required": "Continue monitoring. Maintain current fairness standards.",
                "severity": 1
            },
            "Moderate": {
                "emoji": "🟡",
                "description": "Some ethical concerns detected. Bias exists but within acceptable limits.",
                "action_required": "Review and consider bias mitigation techniques. Monitor closely.",
                "severity": 2
            },
            "High": {
                "emoji": "🔴",
                "description": "Significant ethical concerns. Substantial bias detected across groups.",
                "action_required": "IMMEDIATE ACTION REQUIRED. Apply bias mitigation before deployment.",
                "severity": 3
            }
        }
        
        return classifications.get(risk_level, classifications["High"])
    
    def _generate_recommendations(self, risk_level, max_bias):
        """
        Generate recommendations based on risk level
        
        Args:
            risk_level: Risk level string
            max_bias: Maximum bias percentage
            
        Returns:
            List: Recommendations
        """
        recommendations = []
        
        if risk_level == "Low":
            recommendations = [
                "✓ System meets ethical standards",
                "Continue regular bias monitoring",
                "Document fairness metrics for compliance",
                "Consider periodic re-evaluation"
            ]
        elif risk_level == "Moderate":
            recommendations = [
                "⚠ Apply data resampling techniques",
                "Consider threshold adjustment",
                "Review feature importance for sensitive attributes",
                "Implement fairness constraints in model training",
                "Increase monitoring frequency"
            ]
        else:  # High risk
            recommendations = [
                "🚨 DO NOT DEPLOY without mitigation",
                "Apply comprehensive bias mitigation techniques",
                "Re-collect or rebalance training data",
                "Consider alternative modeling approaches",
                "Implement fairness-aware algorithms",
                "Conduct thorough ethical review",
                "Consult with ethics committee"
            ]
        
        # Add specific recommendations based on bias level
        if max_bias > 20:
            recommendations.append("⚠ Critical: Bias exceeds 20% - major intervention required")
        
        return recommendations
    
    def generate_ethical_report(self, bias_metrics, model_info=None):
        """
        Generate comprehensive ethical evaluation report
        
        Args:
            bias_metrics: Bias metrics from BiasDetector
            model_info: Optional model information
            
        Returns:
            Dict: Complete ethical report
        """
        print("\n" + "=" * 60)
        print("📋 GENERATING ETHICAL COMPLIANCE REPORT")
        print("=" * 60)
        
        # Calculate risk score
        risk_assessment = self.calculate_risk_score(bias_metrics)
        
        # Compile report
        report = {
            'report_metadata': {
                'generated_at': pd.Timestamp.now().isoformat(),
                'report_type': 'Ethical Risk Assessment',
                'version': '1.0'
            },
            'model_information': model_info or {
                'model_type': 'Not specified',
                'training_date': 'Not specified'
            },
            'risk_assessment': risk_assessment,
            'bias_metrics': bias_metrics,
            'compliance_status': self._determine_compliance_status(risk_assessment),
            'next_steps': self._determine_next_steps(risk_assessment['risk_level'])
        }
        
        self.ethical_scores = report
        
        print("\n✓ Ethical report generated successfully")
        return report
    
    def _determine_compliance_status(self, risk_assessment):
        """
        Determine overall compliance status
        
        Args:
            risk_assessment: Risk assessment results
            
        Returns:
            Dict: Compliance status
        """
        risk_level = risk_assessment['risk_level']
        compliance_rate = risk_assessment['compliance_rate']
        
        if risk_level == "Low" and compliance_rate >= 75:
            status = "COMPLIANT"
            color = "🟢"
        elif risk_level == "Moderate" and compliance_rate >= 50:
            status = "CONDITIONALLY COMPLIANT"
            color = "🟡"
        else:
            status = "NON-COMPLIANT"
            color = "🔴"
        
        return {
            'status': status,
            'color': color,
            'compliance_rate': compliance_rate,
            'deployment_approved': status == "COMPLIANT"
        }
    
    def _determine_next_steps(self, risk_level):
        """
        Determine next steps based on risk level
        
        Args:
            risk_level: Risk level string
            
        Returns:
            List: Next steps
        """
        next_steps = {
            "Low": [
                "1. Document current fairness metrics",
                "2. Schedule periodic re-evaluation (quarterly)",
                "3. Proceed with deployment",
                "4. Implement monitoring dashboard"
            ],
            "Moderate": [
                "1. Apply bias mitigation techniques",
                "2. Re-evaluate after mitigation",
                "3. Conduct stakeholder review",
                "4. Implement enhanced monitoring",
                "5. Consider conditional deployment"
            ],
            "High": [
                "1. HALT deployment immediately",
                "2. Apply comprehensive bias mitigation",
                "3. Re-train model with balanced data",
                "4. Conduct full ethical review",
                "5. Re-evaluate all metrics",
                "6. Seek ethics committee approval"
            ]
        }
        
        return next_steps.get(risk_level, next_steps["High"])
    
    def print_summary(self, report):
        """
        Print formatted summary of ethical report
        
        Args:
            report: Ethical report dictionary
        """
        print("\n" + "=" * 70)
        print("📊 ETHICAL COMPLIANCE REPORT SUMMARY")
        print("=" * 70)
        
        risk = report['risk_assessment']
        compliance = report['compliance_status']
        
        print(f"\n{compliance['color']} COMPLIANCE STATUS: {compliance['status']}")
        print(f"   Deployment Approved: {'✓ Yes' if compliance['deployment_approved'] else '✗ No'}")
        
        print(f"\n🎯 RISK ASSESSMENT:")
        print(f"   Risk Level: {risk['risk_level']} {risk['risk_classification']['emoji']}")
        print(f"   Ethical Score: {risk['ethical_score']}/100")
        print(f"   Maximum Bias: {risk['max_bias_percentage']}%")
        print(f"   Compliance Rate: {risk['compliance_rate']}%")
        
        print(f"\n📋 RECOMMENDATIONS:")
        for rec in risk['recommendations']:
            print(f"   {rec}")
        
        print(f"\n🔄 NEXT STEPS:")
        for step in report['next_steps']:
            print(f"   {step}")
        
        print("\n" + "=" * 70)


# Example usage and testing
if __name__ == "__main__":
    # Simulate bias metrics
    sample_bias_metrics = {
        'gender': {
            'demographic_parity': {'bias_percentage': 12.5, 'is_fair': False},
            'equal_opportunity': {'bias_percentage': 8.3, 'is_fair': True},
            'disparate_impact': {'bias_percentage': 15.2, 'is_fair': False},
            'equalized_odds': {'bias_percentage': 10.1, 'is_fair': False}
        },
        'age': {
            'demographic_parity': {'bias_percentage': 6.2, 'is_fair': True},
            'equal_opportunity': {'bias_percentage': 4.8, 'is_fair': True},
            'disparate_impact': {'bias_percentage': 7.5, 'is_fair': True},
            'equalized_odds': {'bias_percentage': 5.9, 'is_fair': True}
        }
    }
    
    # Test ethics evaluator
    evaluator = EthicsEvaluator()
    
    report = evaluator.generate_ethical_report(
        bias_metrics=sample_bias_metrics,
        model_info={'model_type': 'Logistic Regression', 'training_date': '2024-01-15'}
    )
    
    evaluator.print_summary(report)
    
    print("\n✓ Ethics evaluation test completed successfully!")
