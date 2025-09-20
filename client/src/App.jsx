import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Center from "./components/Center";
import Cart from "./components/UI/Cart";
import Invoice from "./components/Invoice";
import Login from "./Pages/Login";
import InvoicesList from "./components/InvoicesList";
import Sale from "./Pages/Sale";
import Product from "./Pages/Product";
import AddEditProduct from "./components/AddEditProduct";
import { Auth } from "./context/AuthContext";
import ProfileUpdate from "./components/ProfileUpdate";
import UserManagement from "./Pages/UserManagement";
import PageNotFound from "./Pages/PageNotFound";
import AppLayout from "./components/AppLayout";

const App = () => {
  const { user } = Auth();
  const router = createBrowserRouter([
    {
      path: "/login",
      element: user?._id ? <Navigate to="/" /> : <Login />,
    },
    {
      path: "/",
      element: user?._id ? <AppLayout /> : <Navigate to="/login" />,
      children: [
        {
          path: "/",
          element: <Center />,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
        {
          path: "/product",
          element: <Product />,
        },
        {
          path: "/invoices",
          element: <InvoicesList />,
        },

        {
          path: "/update",
          element: <ProfileUpdate />,
        },
        {
          path: "/saleHistory",
          element: <Sale />,
        },
        {
          path: "/add-product",
          element: <AddEditProduct />,
        },
        {
          path: "/edit-product/:id",
          element: <AddEditProduct />,
        },
      ],
    },
    { path: "invoice/:orderId", element: <Invoice /> },
    {
      path: "/user",
      element: user?.role === "admin" ? <UserManagement /> : <PageNotFound />,
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
