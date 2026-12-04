import type { CollectionEntry } from 'astro:content';
import type { Locale } from '../config/site';

export type ProjectEntry = CollectionEntry<'projects'>;
export type CareerArea = 'business' | 'systems';
export type InterestArea = 'data-bi' | 'databases' | 'networking';

export const INTEREST_AREA_ORDER: InterestArea[] = ['data-bi', 'databases', 'networking'];

export interface InterestAreaInfo {
  id: InterestArea;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  stack: string[];
  actionLabel: string;
}

const interestAreasByLocale: Record<Locale, InterestAreaInfo[]> = {
  es: [
    {
      id: 'data-bi',
      code: 'DAT.01',
      title: 'Data & BI',
      shortTitle: 'Data & BI',
      description:
        'Limpieza, modelado analítico, KPI, inteligencia comercial, automatización con Python y tableros ejecutivos en Power BI para respaldar decisiones.',
      stack: ['Power BI', 'DAX & Power Query', 'Python', 'pandas', 'KPIs'],
      actionLabel: 'Ver casos de Data & BI',
    },
    {
      id: 'databases',
      code: 'DBM.02',
      title: 'Bases de Datos',
      shortTitle: 'Bases de Datos',
      description:
        'Modelamiento entidad-relación y estrella, SQL Server, T-SQL, MySQL, procedimientos almacenados y persistencia relacional para aplicaciones y analítica.',
      stack: ['SQL Server', 'T-SQL', 'MySQL', 'Modelado relacional', 'JDBC / JPA'],
      actionLabel: 'Ver casos de Bases de Datos',
    },
    {
      id: 'networking',
      code: 'NET.03',
      title: 'Redes y Comunicaciones',
      shortTitle: 'Redes y Comunicaciones',
      description:
        'Diseño de subredes VLSM, enrutamiento IP en Cisco IOS CLI, servicios DHCP, DNS y HTTP, seguridad inalámbrica WPA2-PSK/AES y análisis de infraestructura en Packet Tracer.',
      stack: ['Cisco Packet Tracer', 'VLSM', 'Cisco IOS CLI', 'DHCP / DNS / HTTP', 'WPA2-PSK'],
      actionLabel: 'Ver casos de Redes',
    },
  ],
  en: [
    {
      id: 'data-bi',
      code: 'DAT.01',
      title: 'Data & BI',
      shortTitle: 'Data & BI',
      description:
        'Data cleaning, analytical modeling, KPIs, commercial intelligence, Python automation, and executive Power BI dashboards to support business decisions.',
      stack: ['Power BI', 'DAX & Power Query', 'Python', 'pandas', 'KPIs'],
      actionLabel: 'View Data & BI cases',
    },
    {
      id: 'databases',
      code: 'DBM.02',
      title: 'Databases',
      shortTitle: 'Databases',
      description:
        'Entity-relationship and star modeling, SQL Server, T-SQL, MySQL, stored procedures, and relational persistence supporting both applications and analytics.',
      stack: ['SQL Server', 'T-SQL', 'MySQL', 'Relational modeling', 'JDBC / JPA'],
      actionLabel: 'View Database cases',
    },
    {
      id: 'networking',
      code: 'NET.03',
      title: 'Networking & Communications',
      shortTitle: 'Networking & Comms',
      description:
        'VLSM subnetting, IP routing in Cisco IOS CLI, DHCP, DNS, and HTTP services, WPA2-PSK/AES wireless security, and infrastructure analysis in Packet Tracer.',
      stack: ['Cisco Packet Tracer', 'VLSM', 'Cisco IOS CLI', 'DHCP / DNS / HTTP', 'WPA2-PSK'],
      actionLabel: 'View Networking cases',
    },
  ],
};

const labels = {
  es: {
    categories: {
      'data-bi': 'Datos & BI',
      databases: 'Bases de Datos',
      networking: 'Redes y Comunicaciones',
      consulting: 'Consultoría & procesos',
      'systems-web': 'Sistemas & web',
      'operations-logistics': 'Operaciones & logística',
      'business-strategy': 'Estrategia & negocio',
      'architecture-research': 'Arquitectura & investigación',
    },
    interestAreas: {
      'data-bi': 'Data & BI',
      databases: 'Bases de Datos',
      networking: 'Redes y Comunicaciones',
    },
    status: {
      published: 'Publicado',
      'documentation-improvement': 'En mejora documental',
      'in-progress': 'En desarrollo',
    },
    nature: {
      official: 'Datos oficiales',
      public: 'Fuentes públicas',
      synthetic: 'Datos sintéticos',
      simulated: 'Caso simulado',
      academic: 'Contexto académico',
    },
    type: {
      personal: 'Proyecto personal',
      academic: 'Proyecto académico',
    },
    collaboration: {
      individual: 'Individual',
      group: 'Grupal',
      'not-specified': 'Autoría académica no especificada',
    },
  },
  en: {
    categories: {
      'data-bi': 'Data & BI',
      databases: 'Databases',
      networking: 'Networking & Communications',
      consulting: 'Consulting & processes',
      'systems-web': 'Systems & web',
      'operations-logistics': 'Operations & logistics',
      'business-strategy': 'Business strategy',
      'architecture-research': 'Architecture & research',
    },
    interestAreas: {
      'data-bi': 'Data & BI',
      databases: 'Databases',
      networking: 'Networking & Communications',
    },
    status: {
      published: 'Published',
      'documentation-improvement': 'Documentation in progress',
      'in-progress': 'In progress',
    },
    nature: {
      official: 'Official data',
      public: 'Public sources',
      synthetic: 'Synthetic data',
      simulated: 'Simulated case',
      academic: 'Academic context',
    },
    type: {
      personal: 'Personal project',
      academic: 'Academic project',
    },
    collaboration: {
      individual: 'Individual',
      group: 'Group',
      'not-specified': 'Academic authorship not specified',
    },
  },
} as const;

export function projectHref(project: ProjectEntry): string {
  return project.data.locale === 'es'
    ? `/es/proyectos/${project.data.slug}/`
    : `/en/projects/${project.data.slug}/`;
}

export function categoryLabel(category: string, locale: Locale): string {
  return (
    labels[locale].categories[category as keyof (typeof labels)[Locale]['categories']] ?? category
  );
}

export function statusLabel(status: ProjectEntry['data']['status'], locale: Locale): string {
  return labels[locale].status[status];
}

export function natureLabel(
  nature: ProjectEntry['data']['dataNature'][number],
  locale: Locale,
): string {
  return labels[locale].nature[nature];
}

export function typeLabel(type: ProjectEntry['data']['projectType'], locale: Locale): string {
  return labels[locale].type[type];
}

export function collaborationLabel(
  collaboration: ProjectEntry['data']['collaboration'],
  locale: Locale,
): string {
  return labels[locale].collaboration[collaboration];
}

export function getInterestAreas(locale: Locale): InterestAreaInfo[] {
  return interestAreasByLocale[locale];
}

export function interestAreaLabel(area: InterestArea, locale: Locale): string {
  return labels[locale].interestAreas[area];
}
