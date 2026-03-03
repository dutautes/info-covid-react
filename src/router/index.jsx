import { createBrowserRouter } from "react-router-dom";
import { auth } from "../middleware/auth";
import Template from "../Template";
import App from "../App";
import StateDetail from "../pages/StateDetail";
import About from "../pages/About";
import Login from "../pages/Login";

const router = createBrowserRouter([
  // ── public routes ──────────────────────────────
  {
    element: <Template />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // ── routes yg harus login ─────────────────────────────────
  {
    element: <Template />,
    loader: auth,
    children: [
      {
        path: "/state/:code",
        element: <StateDetail />,
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
  },
]);

export default router;
