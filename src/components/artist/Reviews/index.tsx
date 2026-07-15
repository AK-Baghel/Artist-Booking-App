import { FaStar } from "react-icons/fa";
import type { Review } from "../../../types/artist";

interface ReviewsProps {
  reviews: Review[];
}

const Reviews = ({ reviews }: ReviewsProps) => {
  return (
    <section className="mt-12">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Reviews
      </h2>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-xl border border-slate-700 bg-slate-900 p-5"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-white">
                {review.userName}
              </h3>

              <div className="flex items-center gap-1 text-yellow-400">
                <FaStar />
                <span>{review.rating}</span>
              </div>
            </div>

            <p className="text-slate-300">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;