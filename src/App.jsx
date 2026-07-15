import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import AuthLayout from './layouts/AuthLayout'
import DashboardVariantLayout from './layouts/DashboardVariantLayout'
import EcommerceLayout from './layouts/EcommerceLayout'

import Dashboard from './pages/Dashboard'
import Dashboard2 from './pages/dashboard/Dashboard2'
import Dashboard3 from './pages/dashboard/Dashboard3'
import Dashboard4 from './pages/dashboard/Dashboard4'
import Dashboard5 from './pages/dashboard/Dashboard5'
import Dashboard6 from './pages/dashboard/Dashboard6'

import TaskBoard from './pages/TaskBoard'
import TaskList from './pages/task/TaskList'

import Products from './pages/Products'
import ProductDetails from './pages/ecommerce/ProductDetails'
import AddProduct from './pages/ecommerce/AddProduct'
import Orders from './pages/ecommerce/Orders'
import OrderDetail from './pages/ecommerce/OrderDetail'
import Customers from './pages/ecommerce/Customers'

import CalendarPage from './pages/CalendarPage'
import Mail from './pages/Mail'
import Chat from './pages/Chat'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import FileManager from './pages/FileManager'
import Notes from './pages/Notes'
import Contacts from './pages/Contacts'

import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import LockScreen from './pages/LockScreen'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth pages — no sidebar/topbar */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/lock-screen" element={<LockScreen />} />
      </Route>

      {/* App shell */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardVariantLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="2" element={<Dashboard2 />} />
          <Route path="3" element={<Dashboard3 />} />
          <Route path="4" element={<Dashboard4 />} />
          <Route path="5" element={<Dashboard5 />} />
          <Route path="6" element={<Dashboard6 />} />
        </Route>

        <Route path="/task/board" element={<TaskBoard />} />
        <Route path="/task/list" element={<TaskList />} />

        <Route path="/ecommerce" element={<EcommerceLayout />}>
          <Route index element={<Navigate to="/ecommerce/products" replace />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
        </Route>
        <Route path="/ecommerce/products/:id" element={<ProductDetails />} />
        <Route path="/ecommerce/add-product" element={<AddProduct />} />
        <Route path="/ecommerce/orders/:id" element={<OrderDetail />} />

        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/mail" element={<Mail />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/files" element={<FileManager />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/contacts" element={<Contacts />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
