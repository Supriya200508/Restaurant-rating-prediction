import { Star, TrendingUp, Award } from 'lucide-react';

interface PredictionResultsProps {
  regressionPrediction: {
    predictedRating: number;
    confidence: number;
  } | null;
  classificationPrediction: {
    category: string;
    confidence: number;
  } | null;
  restaurantName: string;
}

export default function PredictionResults({
  regressionPrediction,
  classificationPrediction,
  restaurantName,
}: PredictionResultsProps) {
  if (!regressionPrediction && !classificationPrediction) {
    return null;
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Excellent':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Good':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Average':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Poor':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={24} className="fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star size={24} className="text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star size={24} className="fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={24} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Prediction Results</h2>
        <p className="text-gray-600 mt-1">for {restaurantName}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regressionPrediction && (
          <div className="border-2 border-blue-200 rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="text-blue-600" size={24} />
              <h3 className="text-xl font-semibold text-gray-800">
                Regression Model
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Predicted Rating</p>
                <div className="flex items-center space-x-2">
                  {renderStars(regressionPrediction.predictedRating)}
                </div>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {regressionPrediction.predictedRating.toFixed(1)} / 5.0
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Confidence Score</p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                    style={{
                      width: `${regressionPrediction.confidence * 100}%`,
                    }}
                  ></div>
                </div>
                <p className="text-lg font-semibold text-gray-700 mt-1">
                  {(regressionPrediction.confidence * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        )}

        {classificationPrediction && (
          <div className="border-2 border-green-200 rounded-lg p-6 bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-center space-x-2 mb-4">
              <Award className="text-green-600" size={24} />
              <h3 className="text-xl font-semibold text-gray-800">
                Classification Model
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Predicted Category</p>
                <div
                  className={`inline-block px-6 py-3 rounded-lg border-2 text-xl font-bold ${getCategoryColor(
                    classificationPrediction.category
                  )}`}
                >
                  {classificationPrediction.category}
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Confidence Score</p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-green-600 h-4 rounded-full transition-all duration-500"
                    style={{
                      width: `${classificationPrediction.confidence * 100}%`,
                    }}
                  ></div>
                </div>
                <p className="text-lg font-semibold text-gray-700 mt-1">
                  {(classificationPrediction.confidence * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h4 className="font-semibold text-gray-700 mb-2">Model Information</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>
            <strong>Regression Model:</strong> Predicts exact rating (1.0 - 5.0) using
            weighted feature scoring
          </li>
          <li>
            <strong>Classification Model:</strong> Categorizes restaurants into quality
            tiers (Poor/Average/Good/Excellent)
          </li>
        </ul>
      </div>
    </div>
  );
}
