export type ProjectLogo = {
  src: string;
  label: string;
};

const pesanle: ProjectLogo = {
  src: '/logos/pesanle.png',
  label: 'Pesanle',
};

const onePortal: ProjectLogo = {
  src: '/logos/one-portal.png',
  label: 'One Portal',
};

const olsera: ProjectLogo = {
  src: '/logos/olsera.png',
  label: 'Olsera',
};

const annajah: ProjectLogo = {
  src: '/logos/annajah.png',
  label: 'Annajah Orphancare',
};

const zenwel: ProjectLogo = {
  src: '/logos/zenwel.png',
  label: 'Zenwel',
};

const kompas: ProjectLogo = {
  src: '/logos/kompas.png',
  label: 'Kompas',
};

const projectLogos: Record<string, ProjectLogo> = {
  bunwrite: { src: '/logos/bunwrite.png', label: 'Bunwrite' },
  applypilot: { src: '/logos/applypilot.png', label: 'ApplyPilot' },
  'charlie-system': { src: '/logos/charlie-system.png', label: 'Charlie System' },
  'zenwel-marketplace': zenwel,
  'narasi-dashboard': zenwel,
  'pesanle-seller-dashboard': pesanle,
  'pesanle-storefront': pesanle,
  'pesanle-admin': pesanle,
  'pesanle-accounting': pesanle,
  'pesanle-point-of-sale': pesanle,
  'pesanle-landing-page': pesanle,
  'one-portal-cms': onePortal,
  'one-portal-frontend': onePortal,
  'one-portal-landing-page': onePortal,
  'olsera-backoffice': olsera,
  'annajah-orphancare': annajah,
  'annajah-orphancare-mobile': annajah,
  'olsera-artotel': olsera,
  'olsera-kai-lifestyle': olsera,
  'kompas-kelana-indonesia': kompas,
  'kompas-petualangan-ramadhan': kompas,
  'vip-pupr-tol': kompas,
  'vip-pupr-bendungan': kompas,
  'vip-tbc': kompas,
};

/** Projects without a brand mark fall back to a Material web (globe) icon. */
export function getProjectLogo(slug: string): ProjectLogo | undefined {
  return projectLogos[slug];
}
