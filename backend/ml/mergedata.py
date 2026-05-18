import pandas as pd
import numpy as np


def main():
    # Load datasets
    d1 = pd.read_csv(
        r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\student-mat.csv",
        sep=";"
    )

    d2 = pd.read_csv(
        r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\student-por.csv",
        sep=";"
    )

    # Merge datasets on common student attributes
    d3 = pd.merge(
        d1,
        d2,
        on=[
            "school",
            "sex",
            "age",
            "address",
            "famsize",
            "Pstatus",
            "Medu",
            "Fedu",
            "Mjob",
            "Fjob",
            "reason",
            "nursery",
            "internet"
        ]
    )

    # Print dataset information
    print(f"Total merged students: {d3.shape[0]}")
    print("\nColumns:\n")
    print(d3.columns.to_list())

    # Select 20 random students for demo/testing
    demo_df = d3.sample(n=20, random_state=42)

    # Remove demo students from main dataset
    df = d3.drop(demo_df.index)

    # Save demo dataset
    demo_df.to_csv(
        r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\demo_students.csv",
        index=False
    )

    # Save remaining dataset
    df.to_csv(
        r"C:\Users\dheer\Desktop\Projects\failsafe\backend\data\data_v1.csv",
        index=False
    )

    print("\nFiles saved successfully:")
    print("- demo_students.csv")
    print("- data_v1.csv")


if __name__ == "__main__":
    main()