import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";

import AppLayout from "./Component/Layout/AppLayout";
import Home from "./Pages/Home";
import Events from "./Pages/Events";
import About from "./Pages/About";
import ContactUs from "./Pages/ContactUs";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import CreateEvent from "./Pages/CreateEvent";
import RSVP from "./Pages/RSVP";
import MyEvent from "./Pages/MyEvent";
import UpdateEvent from "./Pages/UpdateEvent";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";

// Protected Route Wrapper
function ProtectedRoute({ children, role }) {
  const { user } = useSelector((state) => state.auth);
  const token = localStorage.getItem("token");
  if (token) {
    if (role && user.role !== role) return <Navigate to="/" replace />;
    return children;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "events", element: <Events /> },
        { path: "about", element: <About /> },
        { path: "contactus", element: <ContactUs /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        {
          path: "rsvp/:eventId",
          element: (
            <ProtectedRoute role="USER">
              <RSVP />
            </ProtectedRoute>
          ),
        }, // RSVP tied to event
        {
          path: "createevent",
          element: (
            <ProtectedRoute role="HOST">
              <CreateEvent />
            </ProtectedRoute>
          ),
        },
        {
          path: "myevent",
          element: (
            <ProtectedRoute role="HOST">
              <MyEvent />
            </ProtectedRoute>
          ),
        },
        {
          path: "updateevent/:id",
          element: (
            <ProtectedRoute role="HOST">
              <UpdateEvent />
            </ProtectedRoute>
          ),
        },
        {
          path: "admindashboard",
          element: (
            <ProtectedRoute role="HOST">
              <AdminDashboard />
            </ProtectedRoute>
          ),
        },
        {
          path: "userdashboard",
          element: (
            <ProtectedRoute role="USER">
              <UserDashboard />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
