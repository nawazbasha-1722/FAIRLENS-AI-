"""
Report Generator Module
Generates PDF reports for ethical compliance and bias analysis
"""

import os
from datetime import datetime
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, Image
)
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
import matplotlib.pyplot as plt
import numpy as np


class ReportGenerator:
    """
    Generates comprehensive PDF reports for bias detection and ethical analysis
    """
    
    def __init__(self):
        self.styles = getSampleStyleSheet()
        self._setup_custom_styles()
        
    def _setup_custom_styles(self):
        """Setup custom paragraph styles"""
        
        # Title style
        self.styles.add(ParagraphStyle(
            name='CustomTitle',
            parent=self.styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#1a1a1a'),
            spaceAfter=30,
            alignment=TA_CENTER,
            fontName='Helvetica-Bold'
        ))
        
        # Subtitle style
        self.styles.add(ParagraphStyle(
            name='CustomSubtitle',
            parent=self.styles['Heading2'],
            fontSize=16,
            textColor=colors.HexColor('#333333'),
            spaceAfter=12,
            spaceBefore=12,
            fontName='Helvetica-Bold'
        ))
        
        # Section header
        self.styles.add(ParagraphStyle(
            name='SectionHeader',
            parent=self.styles['Heading3'],
            fontSize=14,
            textColor=colors.HexColor('#0066cc'),
            spaceAfter=10,
            spaceBefore=15,
            fontName='Helvetica-Bold'
        ))
        
        # Risk level styles
        for risk, color in [('Low', '#28a745'), ('Moderate', '#ffc107'), ('High', '#dc3545')]:
            self.styles.add(ParagraphStyle(
                name=f'Risk{risk}',
                parent=self.styles['Normal'],
                fontSize=14,
                textColor=colors.HexColor(color),
                fontName='Helvetica-Bold'
            ))
    
    def generate_ethical_report(self, ethical_report, bias_metrics, 
                               output_path='reports/ethical_compliance_report.pdf'):
        """
        Generate comprehensive ethical compliance report
        
        Args:
            ethical_report: Ethical evaluation results
            bias_metrics: Bias detection metrics
            output_path: Path to save PDF report
            
        Returns:
            str: Path to generated report
        """
        print("\n" + "=" * 60)
        print("📄 GENERATING PDF REPORT")
        print("=" * 60)
        
        # Create reports directory if it doesn't exist
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        
        # Create PDF document
        doc = SimpleDocTemplate(
            output_path,
            pagesize=letter,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=18
        )
        
        # Container for PDF elements
        story = []
        
        # Add content sections
        story.extend(self._create_title_page(ethical_report))
        story.append(PageBreak())
        
        story.extend(self._create_executive_summary(ethical_report))
        story.append(PageBreak())
        
        story.extend(self._create_risk_assessment_section(ethical_report))
        story.append(Spacer(1, 0.3*inch))
        
        story.extend(self._create_bias_metrics_section(bias_metrics))
        story.append(PageBreak())
        
        story.extend(self._create_recommendations_section(ethical_report))
        story.append(Spacer(1, 0.3*inch))
        
        story.extend(self._create_compliance_section(ethical_report))
        
        # Build PDF
        doc.build(story)
        
        print(f"✓ Report generated successfully: {output_path}")
        return output_path
    
    def _create_title_page(self, ethical_report):
        """Create title page"""
        elements = []
        
        # Title
        title = Paragraph(
            "AI ETHICS & BIAS DETECTION<br/>COMPLIANCE REPORT",
            self.styles['CustomTitle']
        )
        elements.append(title)
        elements.append(Spacer(1, 0.5*inch))
        
        # Report metadata
        metadata = ethical_report.get('report_metadata', {})
        generated_at = metadata.get('generated_at', datetime.now().isoformat())
        
        info_text = f"""
        <para align=center>
        <b>Report Type:</b> Ethical Risk Assessment<br/>
        <b>Generated:</b> {generated_at}<br/>
        <b>Version:</b> 1.0<br/>
        </para>
        """
        
        elements.append(Paragraph(info_text, self.styles['Normal']))
        elements.append(Spacer(1, 1*inch))
        
        # Risk level badge
        risk_level = ethical_report['risk_assessment']['risk_level']
        risk_color = {
            'Low': '#28a745',
            'Moderate': '#ffc107',
            'High': '#dc3545'
        }.get(risk_level, '#dc3545')
        
        risk_badge = f"""
        <para align=center fontSize=18>
        <b>RISK LEVEL:</b><br/>
        <font color="{risk_color}" size=24><b>{risk_level.upper()}</b></font>
        </para>
        """
        
        elements.append(Paragraph(risk_badge, self.styles['Normal']))
        
        return elements
    
    def _create_executive_summary(self, ethical_report):
        """Create executive summary section"""
        elements = []
        
        elements.append(Paragraph("EXECUTIVE SUMMARY", self.styles['CustomSubtitle']))
        elements.append(Spacer(1, 0.2*inch))
        
        risk = ethical_report['risk_assessment']
        compliance = ethical_report['compliance_status']
        
        summary_text = f"""
        This report presents a comprehensive ethical analysis of the AI/ML system, 
        evaluating fairness across sensitive attributes and identifying potential bias.
        <br/><br/>
        <b>Key Findings:</b><br/>
        • Ethical Score: {risk['ethical_score']}/100<br/>
        • Maximum Bias Detected: {risk['max_bias_percentage']}%<br/>
        • Compliance Rate: {risk['compliance_rate']}%<br/>
        • Metrics Passed: {risk['metrics_passed']}/{risk['total_metrics']}<br/>
        • Compliance Status: {compliance['status']}<br/>
        • Deployment Approved: {'Yes' if compliance['deployment_approved'] else 'No'}<br/>
        <br/>
        <b>Risk Classification:</b><br/>
        {risk['risk_classification']['description']}
        """
        
        elements.append(Paragraph(summary_text, self.styles['Normal']))
        
        return elements
    
    def _create_risk_assessment_section(self, ethical_report):
        """Create risk assessment section"""
        elements = []
        
        elements.append(Paragraph("RISK ASSESSMENT", self.styles['CustomSubtitle']))
        elements.append(Spacer(1, 0.2*inch))
        
        risk = ethical_report['risk_assessment']
        
        # Risk metrics table
        risk_data = [
            ['Metric', 'Value'],
            ['Average Bias', f"{risk['average_bias_percentage']}%"],
            ['Maximum Bias', f"{risk['max_bias_percentage']}%"],
            ['Minimum Bias', f"{risk['min_bias_percentage']}%"],
            ['Ethical Score', f"{risk['ethical_score']}/100"],
            ['Risk Level', risk['risk_level']],
            ['Compliance Rate', f"{risk['compliance_rate']}%"]
        ]
        
        risk_table = Table(risk_data, colWidths=[3*inch, 2*inch])
        risk_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0066cc')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 1), (-1, -1), 10),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.lightgrey])
        ]))
        
        elements.append(risk_table)
        
        return elements
    
    def _create_bias_metrics_section(self, bias_metrics):
        """Create bias metrics section"""
        elements = []
        
        elements.append(Paragraph("BIAS METRICS ANALYSIS", self.styles['CustomSubtitle']))
        elements.append(Spacer(1, 0.2*inch))
        
        for attr_name, metrics in bias_metrics.items():
            elements.append(Paragraph(
                f"Sensitive Attribute: {attr_name.upper()}",
                self.styles['SectionHeader']
            ))
            
            # Create metrics table
            metrics_data = [
                ['Fairness Metric', 'Bias %', 'Status']
            ]
            
            for metric_name in ['demographic_parity', 'equal_opportunity', 
                               'disparate_impact', 'equalized_odds']:
                metric = metrics[metric_name]
                bias_pct = metric['bias_percentage']
                status = '✓ Fair' if metric['is_fair'] else '✗ Biased'
                
                metrics_data.append([
                    metric_name.replace('_', ' ').title(),
                    f"{bias_pct:.2f}%",
                    status
                ])
            
            metrics_table = Table(metrics_data, colWidths=[2.5*inch, 1.5*inch, 1.5*inch])
            metrics_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0066cc')),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 11),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
                ('GRID', (0, 0), (-1, -1), 1, colors.black),
                ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
                ('FONTSIZE', (0, 1), (-1, -1), 10),
                ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.lightgrey])
            ]))
            
            elements.append(metrics_table)
            elements.append(Spacer(1, 0.3*inch))
        
        return elements
    
    def _create_recommendations_section(self, ethical_report):
        """Create recommendations section"""
        elements = []
        
        elements.append(Paragraph("RECOMMENDATIONS", self.styles['CustomSubtitle']))
        elements.append(Spacer(1, 0.2*inch))
        
        risk = ethical_report['risk_assessment']
        
        recommendations_text = "<br/>".join([
            f"• {rec}" for rec in risk['recommendations']
        ])
        
        elements.append(Paragraph(recommendations_text, self.styles['Normal']))
        
        return elements
    
    def _create_compliance_section(self, ethical_report):
        """Create compliance section"""
        elements = []
        
        elements.append(Paragraph("NEXT STEPS", self.styles['CustomSubtitle']))
        elements.append(Spacer(1, 0.2*inch))
        
        next_steps = ethical_report['next_steps']
        
        steps_text = "<br/>".join(next_steps)
        elements.append(Paragraph(steps_text, self.styles['Normal']))
        
        return elements
    
    def create_visualization_charts(self, bias_metrics, output_dir='reports/charts'):
        """
        Create visualization charts for bias metrics
        
        Args:
            bias_metrics: Bias metrics dictionary
            output_dir: Directory to save charts
            
        Returns:
            List: Paths to generated charts
        """
        print("\n📊 Generating visualization charts...")
        
        os.makedirs(output_dir, exist_ok=True)
        chart_paths = []
        
        # Chart 1: Bias comparison across attributes
        fig, ax = plt.subplots(figsize=(10, 6))
        
        attributes = list(bias_metrics.keys())
        metrics_names = ['Demographic Parity', 'Equal Opportunity', 
                        'Disparate Impact', 'Equalized Odds']
        
        x = np.arange(len(attributes))
        width = 0.2
        
        for i, metric_key in enumerate(['demographic_parity', 'equal_opportunity',
                                       'disparate_impact', 'equalized_odds']):
            values = [bias_metrics[attr][metric_key]['bias_percentage'] 
                     for attr in attributes]
            ax.bar(x + i*width, values, width, label=metrics_names[i])
        
        ax.set_xlabel('Sensitive Attributes')
        ax.set_ylabel('Bias Percentage (%)')
        ax.set_title('Bias Metrics Comparison Across Attributes')
        ax.set_xticks(x + width * 1.5)
        ax.set_xticklabels(attributes)
        ax.legend()
        ax.axhline(y=5, color='g', linestyle='--', label='Low Risk Threshold')
        ax.axhline(y=15, color='r', linestyle='--', label='High Risk Threshold')
        ax.grid(axis='y', alpha=0.3)
        
        chart_path = os.path.join(output_dir, 'bias_comparison.png')
        plt.tight_layout()
        plt.savefig(chart_path, dpi=300, bbox_inches='tight')
        plt.close()
        
        chart_paths.append(chart_path)
        print(f"  ✓ Created: {chart_path}")
        
        return chart_paths


# Example usage and testing
if __name__ == "__main__":
    # Sample data for testing
    sample_ethical_report = {
        'report_metadata': {
            'generated_at': datetime.now().isoformat(),
            'report_type': 'Ethical Risk Assessment',
            'version': '1.0'
        },
        'risk_assessment': {
            'average_bias_percentage': 10.5,
            'max_bias_percentage': 15.2,
            'min_bias_percentage': 6.3,
            'risk_level': 'Moderate',
            'ethical_score': 84.8,
            'metrics_passed': 6,
            'total_metrics': 8,
            'compliance_rate': 75.0,
            'risk_classification': {
                'description': 'Some ethical concerns detected. Bias exists but within acceptable limits.',
                'action_required': 'Review and consider bias mitigation techniques.'
            },
            'recommendations': [
                'Apply data resampling techniques',
                'Consider threshold adjustment',
                'Implement fairness constraints'
            ]
        },
        'compliance_status': {
            'status': 'CONDITIONALLY COMPLIANT',
            'deployment_approved': False
        },
        'next_steps': [
            '1. Apply bias mitigation techniques',
            '2. Re-evaluate after mitigation',
            '3. Conduct stakeholder review'
        ]
    }
    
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
    
    # Test report generator
    generator = ReportGenerator()
    
    report_path = generator.generate_ethical_report(
        sample_ethical_report,
        sample_bias_metrics
    )
    
    # Generate charts
    charts = generator.create_visualization_charts(sample_bias_metrics)
    
    print("\n✓ Report generation test completed successfully!")
    print(f"  Report: {report_path}")
    print(f"  Charts: {len(charts)} generated")
