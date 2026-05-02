"""
Data Processor Module
Handles data loading, cleaning, preprocessing, and splitting
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler


class DataProcessor:
    """
    Processes datasets for bias detection and ML model training
    """
    
    def __init__(self):
        self.label_encoders = {}
        self.scaler = StandardScaler()
        self.sensitive_attributes = []
        
    def load_data(self, filepath):
        """
        Load dataset from CSV file
        
        Args:
            filepath: Path to CSV file
            
        Returns:
            DataFrame: Loaded dataset
        """
        try:
            df = pd.read_csv(filepath)
            print(f"✓ Dataset loaded successfully: {df.shape[0]} rows, {df.shape[1]} columns")
            return df
        except Exception as e:
            raise Exception(f"Error loading dataset: {str(e)}")
    
    def handle_missing_values(self, df, strategy='mean'):
        """
        Handle missing values in the dataset
        
        Args:
            df: Input DataFrame
            strategy: 'mean', 'median', 'mode', or 'drop'
            
        Returns:
            DataFrame: Cleaned dataset
        """
        print(f"\n📊 Missing values before cleaning:\n{df.isnull().sum()}")
        
        if strategy == 'drop':
            df = df.dropna()
        else:
            for col in df.columns:
                if df[col].isnull().sum() > 0:
                    if df[col].dtype in ['int64', 'float64']:
                        if strategy == 'mean':
                            df[col].fillna(df[col].mean(), inplace=True)
                        elif strategy == 'median':
                            df[col].fillna(df[col].median(), inplace=True)
                    else:
                        # For categorical, use mode
                        df[col].fillna(df[col].mode()[0], inplace=True)
        
        print(f"✓ Missing values handled using '{strategy}' strategy")
        return df
    
    def encode_categorical(self, df, categorical_columns):
        """
        Encode categorical variables
        
        Args:
            df: Input DataFrame
            categorical_columns: List of categorical column names
            
        Returns:
            DataFrame: Encoded dataset
        """
        df_encoded = df.copy()
        
        for col in categorical_columns:
            if col in df_encoded.columns:
                le = LabelEncoder()
                df_encoded[col] = le.fit_transform(df_encoded[col].astype(str))
                self.label_encoders[col] = le
                print(f"✓ Encoded column: {col}")
        
        return df_encoded
    
    def normalize_features(self, X_train, X_test):
        """
        Normalize numerical features
        
        Args:
            X_train: Training features
            X_test: Testing features
            
        Returns:
            Tuple: Normalized (X_train, X_test)
        """
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        print("✓ Features normalized using StandardScaler")
        return X_train_scaled, X_test_scaled
    
    def identify_sensitive_attributes(self, df, sensitive_cols):
        """
        Identify and mark sensitive attributes
        
        Args:
            df: Input DataFrame
            sensitive_cols: List of sensitive attribute names
            
        Returns:
            DataFrame: Dataset with sensitive attributes marked
        """
        self.sensitive_attributes = sensitive_cols
        
        print(f"\n🔍 Sensitive Attributes Identified:")
        for col in sensitive_cols:
            if col in df.columns:
                print(f"  - {col}: {df[col].nunique()} unique values")
        
        return df
    
    def split_data(self, df, target_column, test_size=0.2, random_state=42):
        """
        Split dataset into training and testing sets
        
        Args:
            df: Input DataFrame
            target_column: Name of target variable
            test_size: Proportion of test set
            random_state: Random seed
            
        Returns:
            Tuple: (X_train, X_test, y_train, y_test)
        """
        # Validate dataset size
        total_samples = len(df)
        
        if total_samples == 0:
            raise ValueError("❌ Dataset is empty! No samples to split. Please check your input file.")
        
        if total_samples < 2:
            raise ValueError(f"❌ Dataset has only {total_samples} sample(s). Need at least 2 samples to split.")
        
        # Calculate actual test size
        test_samples = max(1, int(total_samples * test_size))
        train_samples = total_samples - test_samples
        
        if train_samples < 1:
            # Adjust test_size to ensure at least 1 training sample
            test_size = (total_samples - 1) / total_samples
            print(f"⚠️  Adjusted test_size to {test_size:.2%} to accommodate dataset size")
        
        X = df.drop(columns=[target_column])
        y = df[target_column]
        
        try:
            # Try stratified split, but fall back to regular split if it fails
            try:
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=test_size, random_state=random_state, stratify=y
                )
            except ValueError:
                # If stratify fails (e.g., not enough samples per class), use regular split
                print("⚠️  Stratification not possible with this dataset, using regular split")
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=test_size, random_state=random_state
                )
        except Exception as e:
            raise ValueError(f"❌ Error splitting data: {str(e)}")
        
        print(f"\n✓ Data split completed:")
        print(f"  Training set: {X_train.shape[0]} samples")
        print(f"  Testing set: {X_test.shape[0]} samples")
        
        return X_train, X_test, y_train, y_test
    
    def get_group_data(self, df, sensitive_attribute):
        """
        Segment data by sensitive attribute groups
        
        Args:
            df: Input DataFrame
            sensitive_attribute: Name of sensitive attribute
            
        Returns:
            Dict: Data grouped by attribute values
        """
        groups = {}
        unique_values = df[sensitive_attribute].unique()
        
        for value in unique_values:
            groups[value] = df[df[sensitive_attribute] == value]
        
        print(f"\n📊 Data segmented by '{sensitive_attribute}':")
        for value, group_df in groups.items():
            print(f"  Group {value}: {len(group_df)} samples")
        
        return groups
    
    def preprocess_pipeline(self, filepath, target_column, sensitive_cols, 
                           categorical_cols=None, test_size=0.2):
        """
        Complete preprocessing pipeline
        
        Args:
            filepath: Path to dataset
            target_column: Target variable name
            sensitive_cols: List of sensitive attributes
            categorical_cols: List of categorical columns
            test_size: Test set proportion
            
        Returns:
            Dict: Preprocessed data components
        """
        print("=" * 60)
        print("🚀 STARTING DATA PREPROCESSING PIPELINE")
        print("=" * 60)
        
        # Load data
        df = self.load_data(filepath)
        
        # Validate dataset is not empty
        if df.empty or len(df) == 0:
            raise ValueError("❌ Dataset is empty! The uploaded file contains no data. Please check your CSV file.")
        
        if len(df) < 2:
            raise ValueError(f"❌ Dataset has only {len(df)} row(s). Need at least 2 rows to process.")
        
        # Validate target column exists
        if target_column not in df.columns:
            raise ValueError(f"❌ Target column '{target_column}' not found in dataset. Available columns: {df.columns.tolist()}")
        
        # Handle missing values
        df = self.handle_missing_values(df, strategy='mean')
        
        # Identify sensitive attributes
        df = self.identify_sensitive_attributes(df, sensitive_cols)
        
        # Encode user-specified categorical variables
        if categorical_cols:
            df = self.encode_categorical(df, categorical_cols)
        
        # Auto-detect and encode any remaining object/string columns
        # (excluding the target column which is handled separately)
        remaining_object_cols = [
            col for col in df.columns
            if df[col].dtype == 'object' and col != target_column
        ]
        if remaining_object_cols:
            print(f"\n🔄 Auto-encoding remaining categorical columns: {remaining_object_cols}")
            df = self.encode_categorical(df, remaining_object_cols)
        
        # Encode target column if it is categorical (string)
        if df[target_column].dtype == 'object':
            print(f"\n🔄 Encoding target column: {target_column}")
            le_target = LabelEncoder()
            df[target_column] = le_target.fit_transform(df[target_column].astype(str))
            self.label_encoders[target_column] = le_target
            print(f"  Classes: {list(le_target.classes_)}")
        
        # Split data
        X_train, X_test, y_train, y_test = self.split_data(
            df, target_column, test_size=test_size
        )
        
        print("\n" + "=" * 60)
        print("✅ PREPROCESSING COMPLETED SUCCESSFULLY")
        print("=" * 60)
        
        return {
            'X_train': X_train,
            'X_test': X_test,
            'y_train': y_train,
            'y_test': y_test,
            'full_data': df,
            'feature_names': X_train.columns.tolist(),
            'sensitive_attributes': self.sensitive_attributes
        }


# Example usage and testing
if __name__ == "__main__":
    processor = DataProcessor()
    
    # Create sample dataset for testing
    sample_data = {
        'age': [25, 35, 45, 30, 50, 28, 40, 33, 55, 29],
        'gender': ['M', 'F', 'M', 'F', 'M', 'F', 'M', 'F', 'M', 'F'],
        'education': ['BS', 'MS', 'PhD', 'BS', 'MS', 'BS', 'PhD', 'MS', 'BS', 'MS'],
        'experience': [2, 8, 15, 5, 20, 3, 12, 7, 25, 4],
        'score': [75, 85, 95, 70, 90, 72, 88, 82, 92, 78],
        'approved': [0, 1, 1, 0, 1, 0, 1, 1, 1, 0]
    }
    
    df_sample = pd.DataFrame(sample_data)
    df_sample.to_csv('sample_test.csv', index=False)
    
    # Test preprocessing
    result = processor.preprocess_pipeline(
        filepath='sample_test.csv',
        target_column='approved',
        sensitive_cols=['gender', 'age'],
        categorical_cols=['gender', 'education']
    )
    
    print("\n✓ Test completed successfully!")
