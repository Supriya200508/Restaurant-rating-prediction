import { useState } from 'react';
import { Restaurant } from '../lib/supabase';
import { Plus } from 'lucide-react';

interface RestaurantFormProps {
  onSubmit: (restaurant: Restaurant) => void;
  isLoading: boolean;
}

const cuisineTypes = [
  'Italian',
  'Chinese',
  'Indian',
  'Mexican',
  'Japanese',
  'Thai',
  'American',
  'French',
  'Mediterranean',
  'Korean',
];

export default function RestaurantForm({ onSubmit, isLoading }: RestaurantFormProps) {
  const [formData, setFormData] = useState<Restaurant>({
    name: '',
    cuisine_type: 'Italian',
    location_rating: 5,
    service_quality: 5,
    food_quality: 5,
    ambiance: 5,
    price_range: 3,
    hygiene_rating: 5,
    avg_cost_for_two: 50,
    has_online_delivery: false,
    has_table_booking: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof Restaurant, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Restaurant Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter restaurant name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cuisine Type
          </label>
          <select
            value={formData.cuisine_type}
            onChange={(e) => handleChange('cuisine_type', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {cuisineTypes.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Food Quality (1-10): {formData.food_quality}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.food_quality}
            onChange={(e) => handleChange('food_quality', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Quality (1-10): {formData.service_quality}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.service_quality}
            onChange={(e) => handleChange('service_quality', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ambiance (1-10): {formData.ambiance}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.ambiance}
            onChange={(e) => handleChange('ambiance', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hygiene Rating (1-10): {formData.hygiene_rating}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.hygiene_rating}
            onChange={(e) => handleChange('hygiene_rating', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location Rating (1-10): {formData.location_rating}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.location_rating}
            onChange={(e) => handleChange('location_rating', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range (1-5): {formData.price_range}
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={formData.price_range}
            onChange={(e) => handleChange('price_range', Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Avg Cost for Two ($)
          </label>
          <input
            type="number"
            required
            min="1"
            value={formData.avg_cost_for_two}
            onChange={(e) => handleChange('avg_cost_for_two', Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center space-x-6">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.has_online_delivery}
              onChange={(e) => handleChange('has_online_delivery', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Online Delivery</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.has_table_booking}
              onChange={(e) => handleChange('has_table_booking', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Table Booking</span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        <Plus size={20} />
        <span>{isLoading ? 'Predicting...' : 'Predict Rating'}</span>
      </button>
    </form>
  );
}
