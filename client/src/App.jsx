import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'

// Components
import Navbar from './components/Navbar/Navbar'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import AdminRoute from './components/AdminRoute/AdminRoute'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Meals from './pages/Meals'
import MealDetail from './pages/MealDetail'
import RecommendedMeals from './pages/RecommendedMeals'
import Questionnaire from './pages/Questionnaire'
import Profile from './pages/Profile'

// Admin Pages
import Dashboard from './pages/admin/Dashboard'
import ManageMeals from './pages/admin/ManageMeals'
import ManageCategories from './pages/admin/ManageCategories'
import ManageRestrictions from './pages/admin/ManageRestrictions'

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/meals/:id" element={<MealDetail />} />
          
          {/* Protected Routes */}
          <Route path="/meals/recommended" element={
            <ProtectedRoute>
              <RecommendedMeals />
            </ProtectedRoute>
          } />
          <Route path="/questionnaire" element={
            <ProtectedRoute>
              <Questionnaire />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          } />
          <Route path="/admin/meals" element={
            <AdminRoute>
              <ManageMeals />
            </AdminRoute>
          } />
          <Route path="/admin/categories" element={
            <AdminRoute>
              <ManageCategories />
            </AdminRoute>
          } />
          <Route path="/admin/restrictions" element={
            <AdminRoute>
              <ManageRestrictions />
            </AdminRoute>
          } />
        </Routes>
      </main>
    </AuthProvider>
  )
}

export default App
