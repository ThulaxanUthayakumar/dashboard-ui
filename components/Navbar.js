export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <ul className="hidden md:flex gap-6">
        <li className="cursor-pointer hover:text-gray-300">
          Home
        </li>

        <li className="cursor-pointer hover:text-gray-300">
          Users
        </li>

        <li className="cursor-pointer hover:text-gray-300">
          Settings
        </li>
      </ul>

    </nav>
  );
}