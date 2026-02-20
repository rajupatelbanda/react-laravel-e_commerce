import logo from "./logo.svg";
import "./App.css";
import AdminRoutes from "./components/routes/BackAdminRoutes";
import UserRoutes from "./components/routes/UserRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="App">
      <AdminRoutes />
      <UserRoutes />

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
