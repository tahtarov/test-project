import { Outlet, ScrollRestoration } from "react-router-dom";

function App() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollRestoration />
        <Outlet />
      </div>
    </div>
  );
}

export default App;
