export interface Restroom {
  id: number;
  name: string;
  street: string | null;
  city: string | null;
  state: string | null;
  accessible: boolean;
  unisex: boolean;
  directions: string | null;
  comment: string | null;
  latitude: number;
  longitude: number;
  created_at: string;
  updated_at: string;
  downvote: number;
  upvote: number;
  country: string;
  changing_table: boolean;
  edit_id: number;
  approved: boolean;
  distance: number | null;
  bearing: string | null;
}

export interface FilterOptions {
  onlyAccessible: boolean;
  onlyUnisex: boolean;
  onlyChangingTable: boolean;
}

export interface Coordinates {
  lat: number;
  lng: number;
}