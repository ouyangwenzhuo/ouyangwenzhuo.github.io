---
title: Self-Balancing Robot
summary: Embedded C firmware on an STM32F103 that balances a two-wheeled robot with cascaded PID, plus LiDAR obstacle detection over ROS.
areas: [Embedded, Control, Robotics]
year: "2026"
tags: [STM32F103, Embedded C, Cascaded PID, I2C, ROS, C++, Python]
order: 1
featured: true
short: Balancing robot
# cover: ./self-balancing-robot/cover.jpg
# coverAlt: The robot balancing on its two wheels
# repo: https://github.com/ouyangwenzhuo/REPO-NAME
---

## Problem

[2–3 sentences in your words: what the robot has to do, and what makes balancing hard on a small MCU.]

<div class="placeholder">Video · the robot balancing and recovering from a push (10–20 s loop)</div>

## Approach

- **Firmware:** embedded C on an STM32F103 running a cascaded PID balance controller with a 10 ms control period.
- **State handling:** a fail-safe state machine replaced hidden states kept in global variables, so states, transitions and fault handling are explicit and readable.
- **Perception:** raw LiDAR packets are streamed over an ESP-01S Wi-Fi module and parsed into ROS `LaserScan` messages in a C++ node for obstacle detection; a Python TCP bridge node relays motion commands back to the robot.

<div class="placeholder">Diagram · system: IMU → STM32 (cascaded PID) → motors; LiDAR → ESP-01S → ROS → commands back</div>

## Challenges

### Interrupt time breaking the control period

The worst-case ISR time was 1.44 ms, which disturbed the 10 ms control period. Switching to a burst I2C read cut it to 0.55 ms and restored a steady period.

[One or two sentences: how you found it — e.g. how you measured ISR time.]

<div class="media-grid">
  <div class="placeholder">Plot · ISR time before (1.44 ms)</div>
  <div class="placeholder">Plot · ISR time after (0.55 ms)</div>
</div>

## Results & what I learned

- Worst-case ISR time reduced from 1.44 ms to 0.55 ms; steady 10 ms control period.
- [What you learned]
- **Next:** deriving a state-space model for MPC, to benchmark against the existing PID controller.

<!--
  How to add media (delete this comment when done):

  Image (file in src/content/projects/self-balancing-robot/):
  ![The robot balancing](./self-balancing-robot/balance.jpg)

  Silent looping clip, plays like a GIF (file in public/media/self-balancing-robot/):
  <video src="/media/self-balancing-robot/demo.mp4" autoplay muted loop playsinline></video>

  Video with play controls:
  <video src="/media/self-balancing-robot/full-run.mp4" controls preload="metadata"></video>

  Caption under any of them:
  <p class="caption">What the viewer should notice.</p>

  Two pictures side by side:
  <div class="media-grid">

  ![Before](./self-balancing-robot/before.png)
  ![After](./self-balancing-robot/after.png)

  </div>
-->
