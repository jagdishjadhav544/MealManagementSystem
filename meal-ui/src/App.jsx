import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EmployeePage from "./pages/EmployeePage";
import ManagerPage from "./pages/ManagerPage";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login/>}/>
       <Route path="/register" element={<Register />} />
        <Route
        path="/employee"
        element={
          <ProtectedRoute role="Employee">
            <EmployeePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager"
        element={
          <ProtectedRoute role="Manager">
            <ManagerPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;