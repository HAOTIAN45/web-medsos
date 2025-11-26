import { RouterProvider } from "react-router";
import { router } from "./router";
import AuthProvider from "./context/AuthContext";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router}/>
      <ToastContainer position="top-right" limit={3}/>
    </AuthProvider>
  )
}