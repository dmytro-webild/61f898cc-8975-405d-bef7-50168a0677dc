export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/fotos/:slug', label: 'Fotos', pageFile: 'FotoGalleryPage' },
  { path: '/agb', label: 'AGB', pageFile: 'AgbPage' },
];
