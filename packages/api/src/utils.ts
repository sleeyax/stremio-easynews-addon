export function createBasic(username: string, password: string) {
  const userInfo = `${username}:${password}`;

  return `Basic ${btoa(userInfo)}`;
}

/**
 * Prepares a title for Easynews' search:
 * - a `:` makes Easynews answer with an empty body instead of JSON
 * - a `?` makes it find nothing
 * - `/` and long dashes separate words, just like a space does
 */
export function sanitizeQuery(query: string) {
  const sanitized = query.replace(/[:?/–—\s]+/g, ' ').trim();

  // Nothing left to search for, e.g. a title that's just '?'.
  return sanitized || query;
}
