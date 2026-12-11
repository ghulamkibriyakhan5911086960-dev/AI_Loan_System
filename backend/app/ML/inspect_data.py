import pandas as pd


# Load the dataset
df = pd.read_csv("C:/Users/DELL/OneDrive/Desktop/AI_LOAN_APPROVAL_SYSTEM/backend/data/loan_approval_dataset.csv")

# First five records
print(df.head())

# Print datset info
print(df.info())

# Print dataset shape
print(df.shape)

# Print dataset  columns 
print(df.columns.to_list())

# Print check missing values 
print(df.isnull().sum())

# Print dataset target distribution
print(df[' loan_status'].value_counts())
