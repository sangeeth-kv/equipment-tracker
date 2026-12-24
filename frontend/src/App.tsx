import './App.css'
import { Routes, Route, Navigate } from "react-router";
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import {PublicRoute} from "./components/auth/PublicRoute"
import { DashBoard } from './pages/Dashboard'
import { Login } from './pages/Login';

function App() {

  return (
     <Routes>
            <Route element={<PublicRoute/>}>
                <Route path="/login" element={<Login />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<DashBoard />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  )
}

export default App
