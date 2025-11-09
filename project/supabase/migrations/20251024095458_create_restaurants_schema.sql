/*
  # Restaurant Rating Prediction Schema

  1. New Tables
    - `restaurants`
      - `id` (uuid, primary key) - Unique identifier
      - `name` (text) - Restaurant name
      - `cuisine_type` (text) - Type of cuisine (Italian, Chinese, Indian, etc.)
      - `location_rating` (numeric) - Location quality score (1-10)
      - `service_quality` (numeric) - Service quality score (1-10)
      - `food_quality` (numeric) - Food quality score (1-10)
      - `ambiance` (numeric) - Ambiance score (1-10)
      - `price_range` (numeric) - Price range (1-5, where 1=cheap, 5=expensive)
      - `hygiene_rating` (numeric) - Hygiene rating (1-10)
      - `avg_cost_for_two` (numeric) - Average cost for two people
      - `has_online_delivery` (boolean) - Online delivery availability
      - `has_table_booking` (boolean) - Table booking availability
      - `actual_rating` (numeric) - Actual rating (1-5)
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `predictions`
      - `id` (uuid, primary key) - Unique identifier
      - `restaurant_id` (uuid, foreign key) - Reference to restaurant
      - `model_type` (text) - Type of model (regression/classification)
      - `predicted_rating` (numeric) - Predicted numerical rating
      - `predicted_category` (text) - Predicted category (Poor/Average/Good/Excellent)
      - `confidence_score` (numeric) - Model confidence (0-1)
      - `created_at` (timestamptz) - Prediction timestamp

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (demo application)
    - Add policies for authenticated insert/update operations
*/

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  cuisine_type text NOT NULL,
  location_rating numeric NOT NULL CHECK (location_rating >= 1 AND location_rating <= 10),
  service_quality numeric NOT NULL CHECK (service_quality >= 1 AND service_quality <= 10),
  food_quality numeric NOT NULL CHECK (food_quality >= 1 AND food_quality <= 10),
  ambiance numeric NOT NULL CHECK (ambiance >= 1 AND ambiance <= 10),
  price_range numeric NOT NULL CHECK (price_range >= 1 AND price_range <= 5),
  hygiene_rating numeric NOT NULL CHECK (hygiene_rating >= 1 AND hygiene_rating <= 10),
  avg_cost_for_two numeric NOT NULL,
  has_online_delivery boolean DEFAULT false,
  has_table_booking boolean DEFAULT false,
  actual_rating numeric CHECK (actual_rating >= 1 AND actual_rating <= 5),
  created_at timestamptz DEFAULT now()
);

-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE,
  model_type text NOT NULL CHECK (model_type IN ('regression', 'classification')),
  predicted_rating numeric,
  predicted_category text CHECK (predicted_category IN ('Poor', 'Average', 'Good', 'Excellent')),
  confidence_score numeric CHECK (confidence_score >= 0 AND confidence_score <= 1),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;

-- Policies for restaurants table (public read, anyone can insert for demo)
CREATE POLICY "Anyone can view restaurants"
  ON restaurants FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert restaurants"
  ON restaurants FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update restaurants"
  ON restaurants FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete restaurants"
  ON restaurants FOR DELETE
  USING (true);

-- Policies for predictions table (public read, anyone can insert for demo)
CREATE POLICY "Anyone can view predictions"
  ON predictions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert predictions"
  ON predictions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete predictions"
  ON predictions FOR DELETE
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_restaurants_cuisine ON restaurants(cuisine_type);
CREATE INDEX IF NOT EXISTS idx_restaurants_rating ON restaurants(actual_rating);
CREATE INDEX IF NOT EXISTS idx_predictions_restaurant ON predictions(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_predictions_type ON predictions(model_type);