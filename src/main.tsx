import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

// בפרודקשן ה-HTML כבר קיים; בפיתוח ה-root ריק
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
