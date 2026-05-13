export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 bg-gray-900 text-white min-h-screen p-6">

      <ul className="space-y-6">

        <li className="hover:text-gray-400 cursor-pointer">
          Dashboard
        </li>

        <li className="hover:text-gray-400 cursor-pointer">
          Analytics
        </li>

        <li className="hover:text-gray-400 cursor-pointer">
          Users
        </li>

        <li className="hover:text-gray-400 cursor-pointer">
          Settings
        </li>

      </ul>

    </aside>
  );
}