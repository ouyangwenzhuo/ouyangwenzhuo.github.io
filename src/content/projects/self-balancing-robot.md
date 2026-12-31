---
title: Self-Balancing Robot
summary: Embedded C firmware on an STM32F103 that balances a two-wheeled robot with cascaded PID, plus LiDAR obstacle detection over ROS.
areas: [Embedded, Control]
year: "2026"
tags: [STM32F103, Embedded C, Cascaded PID, I2C, ROS, C++, Python]
order: 2
status: bench-tested
sketch: balance
headline: Balancing on a 10 ms deadline.
demo: balance
highlights:
  - { title: A steady 10 ms loop, text: "A burst I2C read cut the worst-case ISR time from 1.44 ms to 0.55 ms." }
  - { title: Faults handled explicitly, text: "A fail-safe state machine replaced hidden states kept in global variables." }
  - { title: LiDAR over Wi-Fi, text: "Raw packets become ROS LaserScan messages in a C++ node, for obstacle detection." }
flow:
  - { title: Balance loop on the STM32F103, steps: [IMU, I2C burst read, Cascaded PID, Motors], loop: Repeats every 10 ms }
  - { title: Obstacle detection over ROS, steps: [LiDAR, ESP-01S Wi-Fi, C++ node, LaserScan], loop: Python TCP bridge sends motion commands back }
specs:
  - { label: MCU, value: STM32F103 }
  - { label: Language, value: Embedded C }
  - { label: Control, value: "Cascaded PID, 10 ms period" }
  - { label: Sensor bus, value: I2C burst read }
  - { label: Fault handling, value: Fail-safe state machine }
  - { label: Link to ROS, value: ESP-01S Wi-Fi }
proof:
  title: Worst-case ISR time
  unit: ms
  before: 1.44
  after: 0.55
  limit: 10
  limitLabel: 10 ms control period
  how: Burst I2C read
short: Balancing robot
# cover: ./self-balancing-robot/cover.jpg
# coverAlt: The robot balancing on its two wheels
# repo: https://github.com/ouyangwenzhuo/REPO-NAME
---

## Problem

A two-wheeled robot falls over unless its firmware keeps correcting it. The controller runs every 10 ms, so reading the sensor, computing the correction and driving the motors all have to finish on time, every time.

## Approach

- **Firmware:** embedded C on an STM32F103 running a cascaded PID balance controller with a 10 ms control period.
- **State handling:** a fail-safe state machine replaced hidden states kept in global variables, so states, transitions and fault handling are explicit and readable.
- **Perception:** raw LiDAR packets are streamed over an ESP-01S Wi-Fi module and parsed into ROS `LaserScan` messages in a C++ node for obstacle detection; a Python TCP bridge node relays motion commands back to the robot.

## Challenges

### Interrupt time breaking the control period

The worst-case ISR time was 1.44 ms, which disturbed the 10 ms control period. Switching to a burst I2C read cut it to 0.55 ms and restored a steady period.

## Results

- Worst-case ISR time reduced from 1.44 ms to 0.55 ms; steady 10 ms control period.
- **Next:** deriving a state-space model for MPC, to benchmark against the existing PID controller.
