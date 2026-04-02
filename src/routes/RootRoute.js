import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from '../routes/ProtectedRoute'
import LoginPage from '../pages/login/LoginPage'
import DashboardPage from '../pages/dashboard/DashboardPage'
import POSPage from '../pages/pos/POSPage'
import InventoryPage from '../pages/inventory/InventoryPage'
import ReportsPage from '../pages/reports/ReportsPage'
import StaffPage from '../pages/staff/StaffPage'
import IntroPage from '../pages/Intro/IntroPage'
import AuthenticatedLayout from '../components/layout/AuthenticatedLayout'
import KOT from '../pages/kot/KotScreen'
import MenuManagement from '../pages/menu/MenuManagement'
import Billing from '../pages/billing/BillingPage'
import WinnerPicker from '../components/giveawayPicker/GiveAwayPicker'

const RootRoutes = () => {
  return (
    <Routes>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/' element={<WinnerPicker />} />
      <Route
        element={
          <ProtectedRoute allowedRoles={['admin', 'manager', 'waiter']}>
            <AuthenticatedLayout />
          </ProtectedRoute>
        }
      >
        <Route path='/dashboard' element={<DashboardPage />} />
        <Route path='/billing' element={<Billing />} />

        <Route path='/pos' element={<POSPage />} />
        <Route path='/kot' element={<KOT />} />
        <Route path='/menu' element={<MenuManagement />} />

        <Route path='/inventory' element={<InventoryPage />} />

        <Route path='/reports' element={<ReportsPage />} />

        <Route path='/staff' element={<StaffPage />} />
      </Route>
    </Routes>
  )
}

export default RootRoutes
