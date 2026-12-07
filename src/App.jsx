import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Appointments from './pages/Appointments'
import Emergency from './pages/Emergency'
import Home from './pages/Home'
import Services from './pages/Services'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="servicios" element={<Services />} />
        <Route path="citas" element={<Appointments />} />
        <Route path="urgencias" element={<Emergency />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}