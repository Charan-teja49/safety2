import { createBrowserRouter } from 'react-router';
import { RoleSelection } from './pages/RoleSelection';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { CustomerHome } from './pages/customer/Home';
import { ProductDetail } from './pages/customer/ProductDetail';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { OrderConfirmation } from './pages/customer/OrderConfirmation';
import { Wishlist } from './pages/customer/Wishlist';
import { Profile } from './pages/customer/Profile';
import { AdminDashboard } from './pages/admin/Dashboard';
import { ArtisanDashboard } from './pages/artisan/Dashboard';
import { ConsultantDashboard } from './pages/consultant/Dashboard';
import { AboutPage, ContactPage, TermsPage, PrivacyPage, FAQPage } from './pages/StaticPages';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RoleSelection,
  },
  {
    path: '/login/:role',
    Component: Login,
  },
  {
    path: '/signup/:role',
    Component: Signup,
  },
  // Customer routes
  {
    path: '/customer/home',
    Component: CustomerHome,
  },
  {
    path: '/customer/product/:id',
    Component: ProductDetail,
  },
  {
    path: '/customer/cart',
    Component: Cart,
  },
  {
    path: '/customer/checkout',
    Component: Checkout,
  },
  {
    path: '/customer/order-confirmation/:orderId',
    Component: OrderConfirmation,
  },
  {
    path: '/customer/wishlist',
    Component: Wishlist,
  },
  {
    path: '/customer/profile',
    Component: Profile,
  },
  // Admin routes
  {
    path: '/admin/dashboard',
    Component: AdminDashboard,
  },
  // Artisan routes
  {
    path: '/artisan/dashboard',
    Component: ArtisanDashboard,
  },
  // Consultant routes
  {
    path: '/consultant/dashboard',
    Component: ConsultantDashboard,
  },
  // Static pages
  {
    path: '/about',
    Component: AboutPage,
  },
  {
    path: '/contact',
    Component: ContactPage,
  },
  {
    path: '/terms',
    Component: TermsPage,
  },
  {
    path: '/privacy',
    Component: PrivacyPage,
  },
  {
    path: '/faq',
    Component: FAQPage,
  },
]);
