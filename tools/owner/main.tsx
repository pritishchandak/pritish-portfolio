import React from "react";
import ReactDOM from "react-dom/client";
import "../../src/styles/index.css";
import { TailorTool } from "./TailorTool";

document.documentElement.setAttribute("data-theme", "light");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TailorTool />
  </React.StrictMode>,
);
