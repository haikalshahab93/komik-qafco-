import { Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from './components/PublicLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import News from './pages/News.jsx'
import NewsDetail from './pages/NewsDetail.jsx'
import Departments from './pages/Departments.jsx'
import DepartmentDetail from './pages/DepartmentDetail.jsx'
import Agenda from './pages/Agenda.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'
import DashboardLayout from './pages/dashboard/DashboardLayout.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import ManagePosts from './pages/dashboard/ManagePosts.jsx'
import PostEditor from './pages/dashboard/PostEditor.jsx'
import ManageEvents from './pages/dashboard/ManageEvents.jsx'
import ManageUsers from './pages/dashboard/ManageUsers.jsx'
import ManageDepartments from './pages/dashboard/ManageDepartments.jsx'
import Profile from './pages/dashboard/Profile.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/berita" element={<News />} />
          <Route path="/berita/:id" element={<NewsDetail />} />
          <Route path="/departemen" element={<Departments />} />
          <Route path="/departemen/:slug" element={<DepartmentDetail />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/tentang" element={<About />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/daftar" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Overview />} />
          <Route path="berita" element={<ManagePosts />} />
          <Route path="berita/baru" element={<PostEditor />} />
          <Route path="berita/:id/edit" element={<PostEditor />} />
          <Route path="agenda" element={<ManageEvents />} />
          <Route path="pengguna" element={<ManageUsers />} />
          <Route path="departemen" element={<ManageDepartments />} />
          <Route path="profil" element={<Profile />} />
        </Route>

        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </>
  )
}
