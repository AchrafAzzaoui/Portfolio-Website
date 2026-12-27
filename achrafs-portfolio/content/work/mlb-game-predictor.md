---
title: ELO-Based MLB Game Predictor
description: A Rice Datathon project exploring whether team travel and pitcher form can inform baseball predictions.
slug: mlb-game-predictor
published: 2025-01-08
format: overview
tags: [machine-learning, sports]
role: Rice Datathon 2024 team developer
stack: [Python, XGBoost, scikit-learn]
outcome: Tested how team travel and pitcher form affect MLB predictions. Placed second at the 2024 Rice Datathon.
hero:
  src: /mlb-travel-map.png
  alt: A map of team travel segments between Major League Baseball stadiums
  caption: Travel routes used in the Datathon project.
links:
  - label: View code
    href: https://github.com/AchrafAzzaoui/Rice-Datathon-
  - label: Datathon submission
    href: https://devpost.com/software/team-coin-flip-travel-fatigue-and-performance
---

Our team used Elo ratings to model team strength and added adjustments for pitcher form. We computed travel distances between stadiums with the Haversine formula and included timing features, such as travel across time zones.

The project tested whether those features help predict game outcomes. It wasn’t designed to establish that travel fatigue causes a team to win or lose.
