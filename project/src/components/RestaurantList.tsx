import { Restaurant, Prediction } from '../lib/supabase';
import { Trash2, Calendar, DollarSign, Star } from 'lucide-react';

interface RestaurantWithPredictions extends Restaurant {
  predictions?: Prediction[];
}

interface RestaurantListProps {
  restaurants: RestaurantWithPredictions[];
  onDelete: (id: string) => void;
}

export default function RestaurantList({ restaurants, onDelete }: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500">No restaurants yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Restaurant History</h2>
      <div className="grid grid-cols-1 gap-4">
        {restaurants.map((restaurant) => {
          const regressionPred = restaurant.predictions?.find(
            (p) => p.model_type === 'regression'
          );
          const classificationPred = restaurant.predictions?.find(
            (p) => p.model_type === 'classification'
          );

          return (
            <div
              key={restaurant.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {restaurant.name}
                    </h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {restaurant.cuisine_type}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-gray-500">Food Quality</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {restaurant.food_quality}/10
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Service</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {restaurant.service_quality}/10
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Ambiance</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {restaurant.ambiance}/10
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Hygiene</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {restaurant.hygiene_rating}/10
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mt-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <DollarSign size={16} />
                      <span>Cost: ${restaurant.avg_cost_for_two} for 2</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star size={16} />
                      <span>Price Range: {restaurant.price_range}/5</span>
                    </div>
                    {restaurant.created_at && (
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>
                          {new Date(restaurant.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {(regressionPred || classificationPred) && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Predictions:
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {regressionPred && (
                          <div className="bg-blue-50 px-4 py-2 rounded-lg">
                            <p className="text-xs text-blue-600 font-medium">
                              Regression
                            </p>
                            <p className="text-lg font-bold text-blue-800">
                              {regressionPred.predicted_rating?.toFixed(1)}/5.0
                            </p>
                          </div>
                        )}
                        {classificationPred && (
                          <div className="bg-green-50 px-4 py-2 rounded-lg">
                            <p className="text-xs text-green-600 font-medium">
                              Classification
                            </p>
                            <p className="text-lg font-bold text-green-800">
                              {classificationPred.predicted_category}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => restaurant.id && onDelete(restaurant.id)}
                  className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete restaurant"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
