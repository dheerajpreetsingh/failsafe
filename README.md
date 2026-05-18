# FAILSAFE — AI-Powered Student Risk Intelligence Platform

## Overview

FAILSAFE is an Explainable AI (XAI) based student risk analytics platform designed to help educational institutions identify academically at-risk students early and generate actionable intervention strategies.

The platform combines:
- Machine Learning based student risk prediction
- Explainable AI using SHAP
- Automated intervention recommendation generation
- Interactive faculty dashboard
- Student-level explainability visualizations

The system enables institutions to move from reactive intervention to proactive academic support.

---

# Key Features

## AI-Based Risk Prediction
Predicts whether a student is at risk of academic failure using:
- Attendance
- Study time
- Absences
- Behavioral indicators
- Family and social attributes
- Academic performance signals

---

## Explainable AI (SHAP)

Every prediction is explainable using SHAP visualizations.

The system provides:
- Global feature importance plots
- Student-specific SHAP force plots
- Transparent AI reasoning

This ensures faculty members can understand:

> WHY a student was flagged

instead of relying on black-box predictions.

---

## AI-Generated Interventions

Automatically recommends personalized intervention strategies such as:
- Academic tutoring
- Attendance monitoring
- Parent meetings
- Counseling support
- Time management assistance

---

## Faculty Dashboard

Enterprise-style analytics dashboard featuring:
- Risk distribution analytics
- Academic health score
- AI insights
- Intervention analytics
- Priority students table
- Risk severity visualization

---

## Student Explainability Profiles

Each student has:
- Risk probability
- Risk category
- AI-generated interventions
- SHAP explainability plots
- Academic health indicators

---

# Tech Stack

## Frontend
- React.js
- React Router DOM
- Recharts
- Axios
- Tailwind CSS

---

## Backend
- FastAPI
- Python
- Pandas
- Joblib

---

## Machine Learning
- XGBoost
- Scikit-learn
- SHAP

---

## Visualization
- Matplotlib
- Recharts

---

# Project Architecture

```text
FAILSAFE
│
├── backend
│   ├── app
│   │   ├── routers
│   │   └── main.py
│   │
│   ├── ml
│   │   ├── predict.py
│   │   ├── shap_explain.py
│   │   ├── interventions.py
│   │   └── model.pkl
│   │
│   ├── data
│   │   ├── new_students.csv
│   │   ├── predictions.csv
│   │   ├── interventions.csv
│   │   └── shap_results.csv
│   │
│   └── output
│       ├── shap_summary.png
│       └── student_*_force.png
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   └── api
│
└── README.md
```

---

# Machine Learning Pipeline

## 1. Student Dataset Upload

Faculty uploads a CSV containing student attributes.

---

## 2. Risk Prediction

The trained XGBoost model predicts:
- Failure risk probability
- Risk label
- Risk category

Categories:
- LOW RISK
- MODERATE RISK
- HIGH RISK
- SEVERE RISK

---

## 3. SHAP Explainability

SHAP generates:
- Global feature importance
- Student-level explanations

---

## 4. Intervention Generation

Rule-based AI intervention engine generates recommendations based on:
- Risk severity
- SHAP feature drivers
- Student profile

---

## 5. Dashboard Analytics

Frontend visualizes:
- Risk analytics
- Explainability
- Intervention intelligence

---

# Explainable AI Workflow

## Global Explainability

The SHAP summary plot shows:
- Most influential features globally
- Positive/negative contribution trends
- Feature importance ranking

---

## Local Explainability

Each student receives:
- SHAP force plot
- Individual prediction reasoning
- Personalized AI interpretation

This enables:

> Transparent and trustworthy AI decision making

---

# Dashboard Features

## Academic Health Score

Overall cohort health metric calculated from risk distribution.

---

## Risk Distribution

Pie chart and bar chart visualization of:
- Severe Risk
- High Risk
- Moderate Risk
- Low Risk

---

## AI Insights

Automated insights generated from prediction patterns.

Examples:
- Attendance is a major predictor
- High-risk students require immediate support
- Tutoring is the most recommended intervention

---

## Intervention Analytics

Tracks intervention recommendation frequency.

---

## Priority Students Table

Highlights students requiring immediate faculty attention.

---

# Authentication

The platform includes:
- Login page
- JWT token-based route protection
- Protected frontend routes

Only authenticated users can access:
- Dashboard
- Upload
- Students
- Explainability pages

---

# Installation Guide

## 1. Clone Repository

```bash
git clone <repository-url>
cd failsafe
```

---

## 2. Backend Setup

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / Mac

```bash
source venv/bin/activate
```

---

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

### Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

## 3. Frontend Setup

### Install Dependencies

```bash
npm install
```

---

### Run Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Usage Workflow

## Step 1 — Login

Faculty logs into the platform.

---

## Step 2 — Upload Student Dataset

Upload a CSV file containing student information.

---

## Step 3 — AI Processing

Backend pipeline automatically:
1. Generates predictions
2. Creates SHAP explanations
3. Generates interventions

---

## Step 4 — Dashboard Analytics

View:
- Risk metrics
- Health score
- AI insights
- Priority students

---

## Step 5 — Student Explainability

Click on a student to access:
- Risk profile
- Intervention plans
- SHAP explainability visualizations

---

# Sample Outputs

## Global SHAP Summary

Displays:
- Feature importance
- Global prediction drivers

---

## Student Force Plot

Shows:
- Individual feature contributions
- Positive vs negative influence

---

# Dataset

Dataset used:

```text
UCI Student Performance Dataset
```

Available on:
- UCI Machine Learning Repository
- Kaggle

---

# Future Improvements

Potential future enhancements include:

## Advanced ML Features
- Drift detection
- Time-series risk tracking
- Counterfactual explanations
- Ensemble learning

---

## MLOps
- MLflow integration
- Airflow retraining pipeline
- Docker deployment
- CI/CD automation

---

## Real-Time Systems
- Kafka streaming
- Live academic monitoring
- Real-time intervention alerts

---

## Enterprise Features
- Role-based access control
- Department filters
- Report export
- PDF intervention reports
- Multi-campus analytics

---

# Educational Impact

FAILSAFE helps institutions:
- Reduce student dropout rates
- Enable early intervention
- Improve academic outcomes
- Build trust in AI systems
- Support data-driven educational decisions

---

# Research & Academic Value

This project demonstrates:
- Explainable AI
- Applied Machine Learning
- Human-centered AI systems
- Educational analytics
- Full-stack AI deployment
- Data visualization
- AI-assisted decision support systems

---

# Authors

Developed as an AI-driven educational analytics platform for proactive student success monitoring and explainable intervention planning.

---

# License

This project is intended for educational and academic purposes.
