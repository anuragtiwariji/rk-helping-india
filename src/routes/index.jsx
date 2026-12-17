import { Outlet } from 'react-router-dom'
import {
  User,
  PlaySquare,
  History,
  Crown,
  CreditCard,
  MessageCircle,
  Bell,
  LayoutDashboard,
  Users,
  Video,
  Images,
  Gem,
  Settings,
  Search,
} from 'lucide-react'

import PublicLayout from '../components/layout/PublicLayout'
import DashboardLayout from '../components/layout/DashboardLayout'
import RequireAuth from '../components/common/RequireAuth'

// Public
import Home from '../pages/public/HomePage'
import About from '../pages/public/AboutPage'
import Videos from '../pages/public/VideoGalleryPage'
import Photos from '../pages/public/PhotoGalleryPage'
import Membership from '../pages/public/MembershipPage'
import Contact from '../pages/public/ContactPage'
import Login from '../pages/auth/LoginPage'
import Register from '../pages/auth/RegisterPage'
import NotFound from '../pages/NotFound'

// User panel
import UserDashboard from '../pages/user/UserDashboard'
import UserProfile from '../pages/user/UserProfile'
import MyVideos from '../pages/user/MyVideos'
import WatchHistory from '../pages/user/WatchHistory'
import UserMembership from '../pages/user/UserMembership'
import UserPayments from '../pages/user/UserPayments'
import UserChat from '../pages/user/UserChat'
import UserNotifications from '../pages/user/UserNotifications'

// Admin panel
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminUsers from '../pages/admin/AdminUsers'
import AdminVideos from '../pages/admin/AdminVideos'
import AdminGallery from '../pages/admin/AdminGallery'
import AdminPremium from '../pages/admin/AdminPremium'
import AdminMembership from '../pages/admin/AdminMembership'
import AdminPayments from '../pages/admin/AdminPayments'
import AdminChat from '../pages/admin/AdminChat'
import AdminNotifications from '../pages/admin/AdminNotifications'
import AdminSettings from '../pages/admin/AdminSettings'
import AdminSeo from '../pages/admin/AdminSeo'

const userItems = [
  { to: '/user', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/user/profile', label: 'Profile', icon: User },
  { to: '/user/videos', label: 'My Videos', icon: PlaySquare },
  { to: '/user/history', label: 'Watch History', icon: History },
  { to: '/user/membership', label: 'Membership', icon: Crown },
  { to: '/user/payments', label: 'Payment History', icon: CreditCard },
  { to: '/user/chat', label: 'Chat', icon: MessageCircle },
  { to: '/user/notifications', label: 'Notifications', icon: Bell },
]

const adminItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'User Management', icon: Users },
  { to: '/admin/videos', label: 'Video Management', icon: Video },
  { to: '/admin/gallery', label: 'Gallery Management', icon: Images },
  { to: '/admin/premium', label: 'Premium Content', icon: Gem },
  { to: '/admin/membership', label: 'Membership Plans', icon: Crown },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/chat', label: 'Chat Management', icon: MessageCircle },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
  { to: '/admin/seo', label: 'SEO Management', icon: Search },
]

function UserShell() {
  return (
    <DashboardLayout items={userItems} panelLabel="My Dashboard">
      <Outlet />
    </DashboardLayout>
  )
}

function AdminShell() {
  return (
    <DashboardLayout items={adminItems} panelLabel="Admin Panel">
      <Outlet />
    </DashboardLayout>
  )
}

export const routes = [
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/videos', element: <Videos /> },
      { path: '/photos', element: <Photos /> },
      { path: '/membership', element: <Membership /> },
      { path: '/contact', element: <Contact /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/user',
    element: (
      <RequireAuth>
        <UserShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <UserDashboard /> },
      { path: 'profile', element: <UserProfile /> },
      { path: 'videos', element: <MyVideos /> },
      { path: 'history', element: <WatchHistory /> },
      { path: 'membership', element: <UserMembership /> },
      { path: 'payments', element: <UserPayments /> },
      { path: 'chat', element: <UserChat /> },
      { path: 'notifications', element: <UserNotifications /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <RequireAuth admin>
        <AdminShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'users', element: <AdminUsers /> },
      { path: 'videos', element: <AdminVideos /> },
      { path: 'gallery', element: <AdminGallery /> },
      { path: 'premium', element: <AdminPremium /> },
      { path: 'membership', element: <AdminMembership /> },
      { path: 'payments', element: <AdminPayments /> },
      { path: 'chat', element: <AdminChat /> },
      { path: 'notifications', element: <AdminNotifications /> },
      { path: 'settings', element: <AdminSettings /> },
      { path: 'seo', element: <AdminSeo /> },
    ],
  },
]

export default routes
