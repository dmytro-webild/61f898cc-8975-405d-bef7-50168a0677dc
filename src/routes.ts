export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/film', label: 'Film', pageFile: 'FilmPage' },
  { path: '/foto', label: 'Foto', pageFile: 'FotoPage' },
  { path: '/das-sind-wir', label: 'Das sind wir', pageFile: 'DasSindWirPage' },
  { path: '/referenzen', label: 'Referenzen', pageFile: 'ReferenzenPage' },
];
