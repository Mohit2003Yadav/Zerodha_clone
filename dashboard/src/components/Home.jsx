import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import "../index.css"; // global styles


const Home = () => {
  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
