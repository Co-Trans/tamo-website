# TAMO: Thinking Apart, Moving as One

Project page for the paper **"Thinking Apart, Moving as One: Fully Decentralized, Communication-Free Collaborative
Humanoid Transport"**.

**Website: https://co-trans.github.io/tamo-website/**

![Each robot estimates the payload from its own sensing, plans the payload's motion, and converts the plan into its own pelvis and palm targets. The same policy carries buckets and desks, carries a table with three robots, and pours balls into a bin.](assets/img/teaser.webp)

## Overview

Humanoids that carry one payload together must agree on how it moves. Existing methods reach this agreement with a
designated leader, inter-robot communication, or shared state information.

TAMO needs none of them. Each humanoid acts only on its own egocentric observations and a language instruction, and
runs three learned modules:

1. a **belief estimator** that infers the payload state from the robot's own camera, proprioception and hand wrenches;
2. a **payload-centric planner** that predicts the payload's motion in the estimated payload frame;
3. a **plan-conditioned controller** with payload-relative formation feedback.

During training, every robot learns to predict the payload motion of one centralized expert from its own
observations. At execution the robots therefore produce consistent plans without communicating.

## Results

In simulation, teams of two or three Unitree G1 humanoids pick up, carry and put down payloads in four tasks: boxes
and buckets, desks, tables with three robots, and pouring balls from a crate into a bin. From pick-up to put-down they
complete 130 of 170 unseen trials (76%). The website shows one video per task with its success rate, the ablations,
the agreement between the robots' plans, and a comparison with ACT and Diffusion Policy trained on the same data.

## Paper and code

The paper is under review. Links will be added here when they are available.

## Citation

```bibtex
@misc{tamo2026,
  title  = {Thinking Apart, Moving as One: Fully Decentralized,
            Communication-Free Collaborative Humanoid Transport},
  author = {Anonymous},
  year   = {2026},
  note   = {Under review}
}
```

## About this repository

The site is plain HTML, CSS and JavaScript with no build step. To view it locally, run `python3 -m http.server` in
this folder and open http://localhost:8000. The typefaces (Space Grotesk, Inter, JetBrains Mono) are bundled under the
SIL Open Font License.
