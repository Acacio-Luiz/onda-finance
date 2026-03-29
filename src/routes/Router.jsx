import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "../pages/Login"
import Dashboard from "../pages/Dashboard"
import Transfer from "../pages/Transfer"

export default function Router() {
  const isAuth = localStorage.getItem("logado")

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={isAuth ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/transfer"
          element={isAuth ? <Transfer /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  )
}