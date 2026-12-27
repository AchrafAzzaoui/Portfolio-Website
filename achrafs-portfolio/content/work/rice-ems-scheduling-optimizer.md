---
title: Rice EMS Scheduling Optimizer
description: An editable shift scheduler for Rice Emergency Medical Services.
slug: rice-ems-scheduling-optimizer
published: 2025-05-29
format: overview
tags: [optimization, full-stack]
featured: true
role: Optimization model and full-stack development, with the INFORMS project team
stack: [React, FastAPI, Python, Gurobi]
outcome: Turns staff availability and coverage rules into editable shift schedules for Rice Emergency Medical Services.
hero:
  src: /rice-ems-calendar.png
  alt: Calendar view with month, week, and day controls and an Export to Calendar button
  caption: The scheduling interface, cropped and redacted to hide roster details.
links:
  - label: View code
    href: https://github.com/AchrafAzzaoui/REMS-Scheduling-Optimizer-INFORMS
---

Rice EMS needed to turn staff availability into a schedule that accounted for role-specific coverage. Our team built a tool that accepts a CSV and uses a Gurobi mixed-integer model to generate a schedule.

I contributed to the optimization model and built the full-stack interface for running it. Schedulers can review assignments on a calendar, adjust shifts, and export the schedule to Google Calendar.
