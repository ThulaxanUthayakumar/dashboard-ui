export default function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded shadow hover:shadow-xl transition">

      <h2 className="text-gray-500 text-lg">
        {title}
      </h2>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>

    </div>
  );
}