import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Restaurant {
  id?: string;
  name: string;
  cuisine_type: string;
  location_rating: number;
  service_quality: number;
  food_quality: number;
  ambiance: number;
  price_range: number;
  hygiene_rating: number;
  avg_cost_for_two: number;
  has_online_delivery: boolean;
  has_table_booking: boolean;
  actual_rating?: number;
  created_at?: string;
}

export interface Prediction {
  id?: string;
  restaurant_id: string;
  model_type: 'regression' | 'classification';
  predicted_rating?: number;
  predicted_category?: string;
  confidence_score: number;
  created_at?: string;
}
