/** Retire l'extension .md/.mdx d'un id d'entrée de collection. */
export const slugFromId = (id: string): string => id.replace(/\.mdx?$/, "");
