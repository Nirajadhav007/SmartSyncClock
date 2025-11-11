export default function StatusCard({ title, value, color }) {
  const colors = {
    green: "from-green-400 to-emerald-600",
    blue: "from-blue-400 to-indigo-600",
    orange: "from-orange-400 to-amber-600",
  };

  return (
    <div className={`bg-gradient-to-r ${colors[color]} text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300`}>
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
