export default function UserCard({ name, email }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-xl transition">

      <h2 className="font-bold text-lg">
        {name}
      </h2>

      <p className="text-gray-500">
        {email}
      </p>

    </div>
  );
}