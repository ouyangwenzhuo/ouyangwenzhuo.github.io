// Simplified two-wheeled balancing robot: a point mass on a massless rod over
// a wheel whose acceleration we command. Used only by the page demo.
const G = 9.81, L = 0.1, U_MAX = 14, DT = 0.001;

export function createRobot() {
  return { t: 0, x: 0, v: 0, th: 0.02, w: 0, u: 0, next: 0, fallen: false };
}

/** Cascaded controller: speed/position loop sets a lean angle, angle loop sets wheel acceleration. */
function control(s) {
  const lean = Math.max(-0.2, Math.min(0.2, -0.2 * s.v - 0.12 * s.x));
  return Math.max(-U_MAX, Math.min(U_MAX, 40 * (s.th - lean) + 2.4 * s.w));
}

/** Advance by `seconds`; the controller runs once every `period` seconds and holds its output. */
export function step(s, seconds, period) {
  for (let i = Math.round(seconds / DT); i > 0 && !s.fallen; i--) {
    if (s.t >= s.next) { s.u = control(s); s.next = s.t + period; }
    s.w += ((G * Math.sin(s.th) - s.u * Math.cos(s.th)) / L) * DT;
    s.th += s.w * DT;
    s.v += s.u * DT;
    s.x += s.v * DT;
    s.t += DT;
    if (Math.abs(s.th) > 1.2) s.fallen = true;
  }
}

export function push(s, dir = 1) { s.w += 3 * dir; }
