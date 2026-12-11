import { Restroom } from '../types/restroom';

export const fetchRestroomsByQuery = async (query: string): Promise<Restroom[]> => {
  const host: string = 'https://refugerestrooms.org';
  const endpoint: string = '/api/v1/restrooms/search';
  const params: string = `?page=1&per_page=20&offset=0&query=${encodeURIComponent(query)}`;

  const response: Response = await fetch(`${host}${endpoint}${params}`, {
    headers: { Accept: 'application/json' }
  });

  if (!response.ok) {
    throw new Error(`Error searching restrooms (Status: ${response.status})`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Unexpected API response format.');
  }

  return data as Restroom[];
};