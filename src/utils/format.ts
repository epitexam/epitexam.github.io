/** Date courte et déterministe (fuseau fixe) pour les listes. */
export const formatShortDate = (date: Date): string =>
  date
    .toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Europe/Paris",
    })
    .replace(".", "");

/** Estimation de lecture à 200 mots/minute, bornée à 3 minutes minimum. */
export const readingTime = (body?: string): string => {
  if (!body) return "6 min";
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(3, Math.round(words / 200))} min`;
};
