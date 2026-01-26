function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white fixed">
      <h1 className="text-2xl font-bold p-6 border-b border-gray-700">
        Admin Panel
      </h1>

      <ul className="mt-6 space-y-2">
        <li className="px-6 py-2 hover:bg-gray-700 cursor-pointer">Dashboard</li>
        <li className="px-6 py-2 hover:bg-gray-700 cursor-pointer">Users</li>
        <li className="px-6 py-2 hover:bg-gray-700 cursor-pointer">Products</li>
        <li className="px-6 py-2 hover:bg-gray-700 cursor-pointer">Orders</li>
        <li className="px-6 py-2 hover:bg-gray-700 cursor-pointer">Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;
