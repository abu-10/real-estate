import { useContext } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";
import Navbar from "./components/Navbar/navbar.jsx";
import HomePage from "./routes/homePage/homePage.jsx";
import ListPage from "./routes/listPage/listPage.jsx";
import SinglePage from "./routes/singlePage/singlePage.jsx";
import Profile from "./routes/profile/Profile.jsx";
import Register from "./routes/Register/Register.jsx";
import Login from "./routes/Login/Login.jsx";
import { AuthContext, AuthContextProvider } from "./context/AuthContext.js";
import "./layout.scss";
import ProfileUpdatePage from "./routes/profileUpdatePage/ProfileUpdatePage.jsx";
import AddPostPage from "./routes/addPostPage/AddPostPage.jsx";
import { listPageLoader, profilePageLoader, singlePageLoader } from "./lib/Loaders.js";
import AboutUs from "./routes/About Us/AboutUs.jsx";
import { SocketContextProvider } from "./context/SocketContext.js";

function App() {
  

  // Protected route wrapper
  const RequireAuth = () => {
    const { currentUser } = useContext(AuthContext);
    return currentUser ? <Outlet /> : <Navigate to="/login" />;
  };

  // Common layout for navbar + content
  const Layout = () => {
    return (
      <div className="layout">
        <div className="NavBar">
          <Navbar />
        </div>
        <div className="content">
          <Outlet />
        </div>
      </div>
    );
  };

  // Router structure
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <HomePage /> },
        {path:"/aboutus", element: <AboutUs />},
        { path: "/list", element: <ListPage />, loader: listPageLoader },
        { path: "/:id", element: <SinglePage />, loader: singlePageLoader, },
        { path: "/login", element: <Login /> },
        { path: "/register", element: <Register /> },

        // Protected section
        {
          element: <RequireAuth />,
          children: [
            { path: "/profile", element: <Profile />, loader: profilePageLoader },
            {path: "/profile/update", element: <ProfileUpdatePage />},
            {path : "/addpost", element: <AddPostPage />}
          ],
        },
      ],
    },
  ]);

  return (
    <AuthContextProvider>
      <SocketContextProvider>
        <RouterProvider router={router} />
      </SocketContextProvider>
    </AuthContextProvider>
  );
}

export default App;
