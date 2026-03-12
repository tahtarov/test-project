import { Outlet } from "react-router-dom";

export const Layout = () => (
  <div className="bg-white py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <Outlet />
    </div>
  </div>
);
