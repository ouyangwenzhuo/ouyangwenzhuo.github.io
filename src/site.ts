// Everything about you that appears on more than one page lives here.
export const site = {
  name: 'Max [Surname]',
  positioning: ['Embedded firmware & control', 'UBC ECE MEng'],
  location: 'Vancouver, BC',
  cv: '/cv.pdf',
  email: 'name@email.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ouyangwenzhuo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/USERNAME' },
  ],
};

// Project categories, in the order they appear on the home page.
// A project's `category` field must be one of these keys.
export const categories = {
  embedded: 'Embedded & control',
  robotics: 'Robotics',
  research: 'Research',
} as const;

export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [Category, ...Category[]];
