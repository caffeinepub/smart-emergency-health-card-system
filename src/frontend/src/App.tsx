import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import Home from './pages/Home';
import Login from './pages/Login';
import PatientRegistration from './pages/PatientRegistration';
import RegistrationSuccess from './pages/RegistrationSuccess';
import Dashboard from './pages/Dashboard';
import HospitalTracker from './pages/HospitalTracker';
import HealthTips from './pages/HealthTips';
import Reminders from './pages/Reminders';
import YourHealthCard from './pages/YourHealthCard';
import AdminDashboard from './pages/AdminDashboard';
import Navigation from './components/Navigation';
import StickyFooterBanner from './components/StickyFooterBanner';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <StickyFooterBanner />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: PatientRegistration,
});

const registrationSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/registration-success',
  component: RegistrationSuccess,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: Dashboard,
});

const hospitalTrackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hospital-tracker',
  component: HospitalTracker,
});

const healthTipsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/health-tips',
  component: HealthTips,
});

const remindersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reminders',
  component: Reminders,
});

const healthCardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/health-card',
  component: YourHealthCard,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboard,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  registrationSuccessRoute,
  dashboardRoute,
  hospitalTrackerRoute,
  healthTipsRoute,
  remindersRoute,
  healthCardRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
