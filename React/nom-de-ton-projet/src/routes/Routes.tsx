import { createBrowserRouter } from "react-router-dom";
import Users from "../pages/users/Users";
import App from "../App";
import Dashboard from "../pages/dashboard/Dashboard";
import UserDetails from "../pages/users-details/UserDetails";
import FriendRequests from "../pages/demands/Demands";
import DemandDetails from "../pages/demands-details/DemandDetails";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "me",
        element: <Dashboard />,
        children: [
          {
            path: "users",
            element: <Users />,
          },
          {
            path: "demandes", // ✅ CORRECTION : juste "demandes"
            element: <FriendRequests />,
          },
          {
            path: "demandes/:requestId", // 👈 NOUVELLE ROUTE
            element: <DemandDetails />,
          },
          {
            path: "users/:userId",
            element: <UserDetails />,
          },
        ],
      },
    ],
  },
]);

export { router };
