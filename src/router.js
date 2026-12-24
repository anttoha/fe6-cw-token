import { createBrowserRouter } from "react-router";
import App from "./App";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import PrivateRoute from "./components/PrivateRoute";
import ProfilePage from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
        {
            index: true,
            Component: HomePage,
        },
        {
            path: "login",
            Component: LoginPage
        },
        {
            Component: PrivateRoute,
            children: [
                {
                    path: "profile",
                    Component: ProfilePage,
                },
            ],
        },
    ],
  },
]);
