export interface Restroom {
  id: number;
  name: string;
  street: string;
  city: string;
  state: string;
  accessible: boolean;
  unisex: boolean;
  directions: string;
  comment: string;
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
  distance: number;
  bearing: string;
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