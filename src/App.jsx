import React from "react";
import Header from "./components/Header";
import { Outlet } from "react-router";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-500">
      <Header />

      <main className="mx-auto max-w-2xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
};

export default App;
