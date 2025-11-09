import { Restaurant } from '../lib/supabase';

export interface RegressionResult {
  predictedRating: number;
  confidence: number;
}

export interface ClassificationResult {
  category: string;
  confidence: number;
}

export function predictRatingRegression(restaurant: Restaurant): RegressionResult {
  const weights = {
    food_quality: 0.35,
    service_quality: 0.20,
    ambiance: 0.15,
    hygiene_rating: 0.15,
    location_rating: 0.10,
    price_range: -0.05,
  };

  const normalizedScore =
    (restaurant.food_quality / 10) * weights.food_quality +
    (restaurant.service_quality / 10) * weights.service_quality +
    (restaurant.ambiance / 10) * weights.ambiance +
    (restaurant.hygiene_rating / 10) * weights.hygiene_rating +
    (restaurant.location_rating / 10) * weights.location_rating +
    (restaurant.price_range / 5) * weights.price_range;

  let predictedRating = normalizedScore * 5;

  if (restaurant.has_online_delivery) {
    predictedRating += 0.15;
  }
  if (restaurant.has_table_booking) {
    predictedRating += 0.10;
  }

  predictedRating = Math.max(1, Math.min(5, predictedRating));

  const featureVariance =
    Math.abs(restaurant.food_quality - restaurant.service_quality) +
    Math.abs(restaurant.food_quality - restaurant.ambiance) +
    Math.abs(restaurant.service_quality - restaurant.ambiance);

  const confidence = Math.max(0.6, 1 - featureVariance / 100);

  return {
    predictedRating: Math.round(predictedRating * 10) / 10,
    confidence: Math.round(confidence * 100) / 100,
  };
}

export function predictRatingClassification(restaurant: Restaurant): ClassificationResult {
  const avgScore =
    (restaurant.food_quality +
      restaurant.service_quality +
      restaurant.ambiance +
      restaurant.hygiene_rating +
      restaurant.location_rating) /
    5;

  let category: string;
  let baseConfidence: number;

  if (avgScore >= 8.5) {
    category = 'Excellent';
    baseConfidence = 0.90;
  } else if (avgScore >= 7.0) {
    category = 'Good';
    baseConfidence = 0.85;
  } else if (avgScore >= 5.0) {
    category = 'Average';
    baseConfidence = 0.80;
  } else {
    category = 'Poor';
    baseConfidence = 0.75;
  }

  if (restaurant.has_online_delivery && restaurant.has_table_booking) {
    baseConfidence += 0.05;
  }

  const priceAdjustment = restaurant.price_range <= 3 ? 0.03 : -0.02;
  baseConfidence += priceAdjustment;

  const confidence = Math.min(0.98, Math.max(0.65, baseConfidence));

  return {
    category,
    confidence: Math.round(confidence * 100) / 100,
  };
}
