// There is one route per main page, never one route per project.
export const pages = [
  { path: '/', label: 'Accueil', title: 'Accueil' },
  { path: '/projets', label: 'Projets', title: 'Projets' },
  { path: '/a-propos', label: 'À propos', title: 'À propos & compétences' },
  { path: '/parcours', label: 'Parcours', title: 'Formation & expérience' },
  { path: '/contact', label: 'Contact', title: 'Contact' },
];

export const mainNavigation = pages.filter(page => page.path !== '/veille');
