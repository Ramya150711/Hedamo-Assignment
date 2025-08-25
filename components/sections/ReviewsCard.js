export default function ReviewsCard({ reviews }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4">
      <h3 className="font-semibold text-gray-800 mb-2">Reviews</h3>
      {reviews && reviews.length > 0 ? (
        reviews.map((rev, index) => (
          <p key={index} className="text-gray-600 text-sm mb-1">
            ⭐ {rev.rating} - {rev.comment}
          </p>
        ))
      ) : (
        <p className="text-gray-500 text-sm">No reviews yet.</p>
      )}
    </div>
  );
}
