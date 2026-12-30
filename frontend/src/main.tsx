import React from "react";
import ReactDOM from "react-dom/client";
import "cesium/Build/Cesium/Widgets/widgets.css";
import "./styles.css";
import { App } from "./app/App";

const root = document.getElementById("root");
if (!root) {
  throw new Error('Missing app root element with id "root".');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
