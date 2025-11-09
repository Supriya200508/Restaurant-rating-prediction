import { useState, useEffect } from 'react';
import { supabase, Restaurant, Prediction } from './lib/supabase';
import {
  predictRatingRegression,
  predictRatingClassification,
} from './models/predictionModels';
import RestaurantForm from './components/RestaurantForm';
import PredictionResults from './components/PredictionResults';
import RestaurantList from './components/RestaurantList';
import { ChefHat, BarChart3 } from 'lucide-react';

interface RestaurantWithPredictions extends Restaurant {
  predictions?: Prediction[];
}

function App() {
  const [restaurants, setRestaurants] = useState<RestaurantWithPredictions[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState<{
    regression: { predictedRating: number; confidence: number } | null;
    classification: { category: string; confidence: number } | null;
    restaurantName: string;
  } | null>(null);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    const { data: restaurantsData, error: restaurantsError } = await supabase
      .from('restaurants')
      .select('*')
      .order('created_at', { ascending: false });

    if (restaurantsError) {
      console.error('Error loading restaurants:', restaurantsError);
      return;
    }

    const restaurantsWithPredictions = await Promise.all(
      (restaurantsData || []).map(async (restaurant) => {
        const { data: predictionsData } = await supabase
          .from('predictions')
          .select('*')
          .eq('restaurant_id', restaurant.id);

        return {
          ...restaurant,
          predictions: predictionsData || [],
        };
      })
    );

    setRestaurants(restaurantsWithPredictions);
  };

  const handleSubmit = async (restaurantData: Restaurant) => {
    setIsLoading(true);

    try {
      const { data: insertedRestaurant, error: insertError } = await supabase
        .from('restaurants')
        .insert([restaurantData])
        .select()
        .single();

      if (insertError) throw insertError;

      const regressionResult = predictRatingRegression(restaurantData);
      const classificationResult = predictRatingClassification(restaurantData);

      const predictions = [
        {
          restaurant_id: insertedRestaurant.id,
          model_type: 'regression' as const,
          predicted_rating: regressionResult.predictedRating,
          confidence_score: regressionResult.confidence,
        },
        {
          restaurant_id: insertedRestaurant.id,
          model_type: 'classification' as const,
          predicted_category: classificationResult.category,
          confidence_score: classificationResult.confidence,
        },
      ];

      const { error: predictionsError } = await supabase
        .from('predictions')
        .insert(predictions);

      if (predictionsError) throw predictionsError;

      setCurrentPrediction({
        regression: regressionResult,
        classification: classificationResult,
        restaurantName: restaurantData.name,
      });

      await loadRestaurants();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save restaurant and predictions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this restaurant?'
    );
    if (!confirmed) return;

    const { error } = await supabase.from('restaurants').delete().eq('id', id);

    if (error) {
      console.error('Error deleting restaurant:', error);
      alert('Failed to delete restaurant');
    } else {
      await loadRestaurants();
      if (
        currentPrediction &&
        restaurants.find((r) => r.id === id)?.name === currentPrediction.restaurantName
      ) {
        setCurrentPrediction(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <ChefHat size={48} className="text-blue-600" />
            <h1 className="text-5xl font-bold text-gray-900">
              Restaurant Rating Predictor
            </h1>
          </div>
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <BarChart3 size={20} />
            <p className="text-lg">
              Machine Learning powered predictions using Regression & Classification
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Enter Restaurant Details
            </h2>
            <RestaurantForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Prediction Results
            </h2>
            {currentPrediction ? (
              <PredictionResults
                regressionPrediction={currentPrediction.regression}
                classificationPrediction={currentPrediction.classification}
                restaurantName={currentPrediction.restaurantName}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center h-full flex items-center justify-center">
                <div>
                  <BarChart3 size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">
                    Submit a restaurant to see predictions
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12">
          <RestaurantList restaurants={restaurants} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}

export default App;
