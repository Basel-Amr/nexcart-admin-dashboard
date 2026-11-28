import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function AdminLayout() {
  return (
    <div
      className="
      min-h-screen w-full overflow-x-hidden
      bg-(--nc-page-bg)
      transition-colors duration-300
    "
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Fixed Navbar */}
      <Navbar />

      {/* Main Dashboard Area */}
      <div
        className="
        min-h-screen min-w-0
        pt-[84px]
        transition-[margin] duration-300
        lg:ml-72
      "
      >
        <main
          className="
          min-h-[calc(100vh-84px)]
          min-w-0
          p-4
          sm:p-6
          lg:p-8
        "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
