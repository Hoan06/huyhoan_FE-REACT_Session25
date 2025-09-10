import { createBrowserRouter } from "react-router-dom";
// import ListUser from "../components/ListUser";
// import UserDetail from "../components/UserDetail";
import NotFound from "../pages/NotFound";
import Register from "../pages/Register";
import Login from "../pages/Login";
// import Home from "../pages/Home";
// import Contact from "../pages/Contact";
// import Login from "../pages/Login";
// import Register from "../pages/Register";
// import NotFound from "../pages/NotFound";
// import Product from "../pages/Product";
// import HomePage from "../pages/HomePage";

// export const routers = createBrowserRouter([
//   { path: "/", element: <Home></Home> },
//   { path: "/contact", element: <Contact></Contact> },
//   { path: "/login", element: <Login></Login> },
//   { path: "/register", element: <Register></Register> },
//   { path: "/product", element: <Product></Product> },
//   { path: "/home-page", element: <HomePage></HomePage> },
//   { path: "*", element: <NotFound /> },
//   { path: "/not-found", element: <NotFound /> },
// ]);

// Bài 8
// export const routers = createBrowserRouter([
//   { path: "/", element: <ListUser /> },
//   { path: "/users/:id", element: <UserDetail /> },
//   { path: "*", element: <NotFound /> },
// ]);

//Bài 9

export const routers = createBrowserRouter([
  { path: "/", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "*", element: <NotFound /> },
]);
