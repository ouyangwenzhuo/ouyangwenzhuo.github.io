// Everything about you that appears on more than one page lives here.
export const site = {
  name: 'Wenzhuo',
  positioning: ['Embedded systems & control', 'UBC ECE MEng'],
  location: 'Vancouver, BC',
  cv: '/cv.pdf',
  email: 'wzouyang@student.ubc.ca',
  links: [
    { label: 'GitHub', href: 'https://github.com/ouyangwenzhuo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wenzhuo-ouyang-b3498a371/' },
  ],
};

// Areas a project can belong to (a project can have several). Shown as
// labels on cards, project pages and the Projects list, in this order.
export const areas = ['Embedded', 'Control', 'Robotics', 'Research'] as const;
export type Area = (typeof areas)[number];
