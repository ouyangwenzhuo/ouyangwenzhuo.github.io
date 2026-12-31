---
title: Person Identification from Accelerometer Data
summary: Machine learning models that identify people from accelerometer data, reaching 89.87% closed-set accuracy.
areas: [Other]
year: "2024–2025"
tags: [Python, Random Forest, XGBoost, LSTM, SMOTE]
order: 7
status: complete
sketch: accel
short: QMUL research
---

Research project, Queen Mary University of London (Oct 2024 – May 2025).

## Problem

Identify a person from accelerometer data, including the open-set case: recognising that someone is not in the training data at all.

## Approach

- Developed and evaluated Random Forest, XGBoost and LSTM models in Python.
- Feature engineering and SMOTE oversampling to handle class imbalance.
- Validated with K-fold and Leave-One-Subject-Out cross-validation.

## Results

- 89.87% closed-set accuracy.
- 0.8167 ROC AUC in open-set detection.
- Feature engineering and SMOTE improved performance by 10%.
