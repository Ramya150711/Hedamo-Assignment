export default function TraceabilityCard({ info }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4">
      <h3 className="font-semibold text-gray-800 mb-1">Traceability</h3>
      <p className="text-gray-600 text-sm">{info}</p>
    </div>
  );
}
