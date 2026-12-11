import { Restroom } from '../types/restroom';

export const fetchRestroomsByQuery = async (query: string): Promise<Restroom[]> => {
  const host = 'https://refugerestrooms.org';
  const endpoint = '/api/v1/restrooms/search';
  const params = `?page=1&per_page=20&offset=0&query=${encodeURIComponent(query)}`;
  
  const response = await fetch(`${host}${endpoint}${params}`, {
    headers: { Accept: 'application/json' }
  });

  if (!response.ok) {
    throw new Error(`Error searching restrooms (Status: ${response.status})`);
  }

  return await response.json();
};