'use client';
import { useState } from 'react';
import { Star, ThumbsUp, Filter } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
  images?: string[];
}

interface ProductReviewsProps {
  productId: string;
  reviews?: Review[];
  averageRating?: number;
  totalReviews?: number;
}

const mockReviews: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    date: '2024-01-15',
    title: 'Excellent quality!',
    content: 'This product exceeded my expectations. The build quality is outstanding and it arrived quickly. Highly recommend!',
    helpful: 24,
    images: [],
  },
  {
    id: '2',
    author: 'John D.',
    rating: 4,
    date: '2024-01-10',
    title: 'Great value for money',
    content: 'Very good product for the price. A few minor issues but overall satisfied with my purchase.',
    helpful: 15,
    images: [],
  },
  {
    id: '3',
    author: 'Emily R.',
    rating: 5,
    date: '2024-01-05',
    title: 'Perfect!',
    content: 'Exactly what I was looking for. The quality is top-notch and it looks beautiful.',
    helpful: 32,
    images: [],
  },
];

export function ProductReviews({ productId, reviews = mockReviews, averageRating = 4.5, totalReviews = 127 }: ProductReviewsProps) {
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful'>('recent');

  const filteredReviews = reviews
    .filter(r => filterRating === null || r.rating === filterRating)
    .sort((a, b) => sortBy === 'recent' ? new Date(b.date).getTime() - new Date(a.date).getTime() : b.helpful - a.helpful);

  const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: Math.round((reviews.filter(r => r.rating === rating).length / reviews.length) * 100) || 0,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 flex-shrink-0 text-center lg:text-left">
          <div className="text-5xl font-bold text-gray-900 mb-2">{averageRating}</div>
          <div className="flex items-center justify-center lg:justify-start gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <p className="text-gray-500 text-sm">{totalReviews.toLocaleString()} reviews</p>
        </div>
        <div className="flex-1 space-y-2">
          {ratingCounts.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center gap-3">
              <span className="text-sm text-gray-600 w-12">{rating} Stars</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${percentage}%` }} />
              </div>
              <span className="text-sm text-gray-500 w-10">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-t border-b border-gray-100 py-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">Filter:</span>
          {[null, 5, 4, 3, 2, 1].map((rating) => (
            <button
              key={rating ?? 'all'}
              onClick={() => setFilterRating(rating)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filterRating === rating
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {rating === null ? 'All' : `${rating} Stars`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'recent' | 'helpful')}
            className="px-3 py-1 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{review.author}</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
              <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-3">{review.content}</p>
              <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                Helpful ({review.helpful})
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No reviews found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
