---
title: "SignLingo: Real-Time ASL Gloss Translator and Feedback System"
description: A two-stage prototype for translating English into ASL gloss and evaluating isolated signs.
slug: signlingo
published: 2025-05-29
format: overview
tags: [computer-vision, nlp]
featured: true
role: Co-author and developer
stack: [Python, PyTorch, T5, BART, Swin 3D, MediaPipe]
outcome: Translates English into ASL gloss and gives real-time signing feedback.
hero:
  src: /signlingo-classification.png
  alt: Four examples of isolated signs from the paper, showing two correct and two incorrect label predictions
  caption: Classification examples from the project paper.
links:
  - label: View code
    href: https://github.com/j00lee/SignLingo
  - label: Read the paper
    href: https://drive.google.com/file/d/1xayC42N9IPsycPkAotcoMTFNYmJJKARx/view?usp=sharing
---

Our team fine-tuned T5 and BART to translate English into ASL gloss, a written notation for signs. To evaluate physical signing, we combined a Swin 3D video model with pose landmarks from MediaPipe.

The paper compares translation on synthetic and real-world datasets and explains why we switched from still images to clips for sign recognition. The classifier covers a limited set of isolated signs; it does not interpret continuous ASL video.
