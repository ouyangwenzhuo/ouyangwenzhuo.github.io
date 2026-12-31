// Everything about you that appears on more than one page lives here.
export const site = {
  name: 'Wenzhuo',
  positioning: ['Embedded firmware & control', 'UBC ECE MEng'],
  location: 'Vancouver, BC',
  cv: '/cv.pdf',
  /** File name visitors get when they download the CV. */
  cvFileName: 'Wenzhuo_Ouyang_Resume.pdf',
  /** Short credential shown in every browser-tab title. */
  credential: 'Firmware portfolio',
  email: 'wzouyang@student.ubc.ca',
  links: [
    { label: 'GitHub', href: 'https://github.com/ouyangwenzhuo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wenzhuo-ouyang-b3498a371/' },
  ],
};

// Areas a project can belong to (a project can have several). Shown as
// labels on cards, project pages and the Projects list, in this order.
export const areas = ['Embedded', 'Control', 'Hardware', 'Other'] as const;
export type Area = (typeof areas)[number];
