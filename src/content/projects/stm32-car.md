---
title: STM32 Smart Car
summary: "[One sentence: what the car does and how it is controlled.]"
category: embedded
type: Embedded · Control
year: "20XX"
tags: [STM32, C, PID, Sensors]
order: 1
featured: true
short: STM32 car
# cover: ./stm32-car/cover.jpg
# coverAlt: The car on the test track
# repo: https://github.com/ouyangwenzhuo/stm32-car
---

## Problem

[2–4 sentences. What did the car need to do, and what made that hard? For example: the task, the constraints (hardware, time, course rules), and what "working" meant.]

<div class="placeholder">Video · the car doing the task (10–20 s loop)</div>

<!--
  How to add media (delete this comment when done):

  Image (file in src/content/projects/stm32-car/):
  ![The car on the test track](./stm32-car/track.jpg)

  Silent looping clip, plays like a GIF (file in public/media/stm32-car/):
  <video src="/media/stm32-car/demo.mp4" autoplay muted loop playsinline></video>

  Video with play controls:
  <video src="/media/stm32-car/full-run.mp4" controls preload="metadata"></video>

  Caption under any of them:
  <p class="caption">What the viewer should notice.</p>

  Two pictures side by side:
  <div class="media-grid">

  ![Before](./stm32-car/before.png)
  ![After](./stm32-car/after.png)

  </div>
-->

## Approach

[How you built it. Keep each point short; a recruiter skims this.]

- **Hardware:** [MCU, motor driver, sensors, power]
- **Firmware:** [structure: timers, interrupts, control loop rate, communication]
- **Control:** [what you controlled (speed / heading / line position) and how — PID, tuning method]

<div class="placeholder">Diagram · system block diagram (sensors → MCU → motor driver → motors)</div>

## Challenges

[1–3 real problems and how you solved them. This is the part interviewers ask about.]

### [Challenge 1, e.g. noisy encoder readings]

[What happened, how you found the cause, what you changed.]

<div class="media-grid">
  <div class="placeholder">Plot · before</div>
  <div class="placeholder">Plot · after</div>
</div>

## Results & what I learned

- [Result with a number if you have one, e.g. lap time, tracking error, success rate]
- [What you would do differently next time]
