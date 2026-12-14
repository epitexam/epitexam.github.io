// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Epitexam";
export const SITE_DESCRIPTION =
  "Portfolio de Epitexam - Développeur passionné par les technologies et l'innovation. Découvrez mes projets et articles dans le domaine du développement logiciel.";
export const GITHUB_URL = "https://github.com/epitexam";
export const ALT_DESCRIPTION =
  "Vue en contre-plongée de plusieurs immeubles de bureaux imposants plongés dans l'obscurité";

export const SITE_THEME_COLOR = "#0d0d0f";

export const ABOUT_META_DESCRIPTION =
  "Découvrez le parcours d'Epitexam, développeur Full-Stack (Web, Backend, Embarqué). 3 ans d'expérience.";

export const TOOLS_META_DESCRIPTION =
  "Stack technique d'epitexam : TypeScript, React, Node.js, PostgreSQL, Docker. Langages, frameworks et environnements utilisés en production.";

/** Titre d'onglet homogène : « Page – Epitexam ». */
export const pageTitle = (name: string): string => `${name} – ${SITE_TITLE}`;
