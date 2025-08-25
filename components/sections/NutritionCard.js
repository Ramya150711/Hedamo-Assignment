export default function NutritionCard({ nutrition }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-4">
      <h3 className="font-bold mb-2">Nutrition</h3>
      <ul className="list-disc pl-4">
        {Object.entries(nutrition).map(([key, value]) => (
          <li key={key}>
            {key}: {value}
          </li>
        ))}
      </ul>
    </div>
  );
}
