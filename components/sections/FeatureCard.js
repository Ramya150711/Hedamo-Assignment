export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4">
      <h3 className="font-semibold text-gray-800 mb-1">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
