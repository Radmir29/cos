import React from "react";
import Header from "../../widgets/header/Header";
import { Outlet } from "react-router";
import './Layout.css'

function Layout() {
  return (
    <div className="container">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
