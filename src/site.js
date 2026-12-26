// Facts about the site that more than one page needs
export const site = {
  url: 'https://www.kneejar.com',
  title: 'Jacob Hayes',
  tagline: 'Marketing, business planning and ecommerce',
  description: "Jacob Hayes helps small businesses with marketing, business planning and ecommerce management. When the right tool doesn't exist, he builds it.",
  email: 'jacob@kneejar.com',
  mailto: 'mailto:jacob@kneejar.com',
  github: 'https://github.com/haye8277',
  linkedin: 'https://www.linkedin.com/in/jacob-hayes-028a73170',
  soundcloud: 'https://soundcloud.com/knee-jar',
  image: '/assets/img/social-card.jpg', // link previews, 1200 x 630
};

// full years with the same brands, since September 2017. Counted again on every build
export const years = Math.floor((Date.now() - Date.UTC(2017, 8, 1)) / 31557600000);

// drafts show in the preview on this PC (npm run dev) and never in the published site
export const ready = item => !item.draft || import.meta.env.MODE !== 'production';
