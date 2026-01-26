export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-primary">
      <h4 className="text-sm text-gray-500 mb-1">{title}</h4>
      <p className="text-3xl font-bold text-primary-dark">{value}</p>
    </div>
  );
}