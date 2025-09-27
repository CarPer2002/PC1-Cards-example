/**
 * summary: Domain model for Joke resource from ChuckNorris API.
 * author: Jhordi Carranza
 */
export interface Joke {
  id: string;
  value: string;
  categories: string[]; // API returns array of categories
  icon_url?: string;
  url?: string;
}
