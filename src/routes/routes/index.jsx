import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import CompactLayout from 'src/layouts/compact';
import AuthGuard from 'src/auth/guard/auth-guard';
import LogoutPage from 'src/pages/auth/logoutPage';
import DashboardLayout from 'src/layouts/dashboard';
import CountryPage from 'src/pages/Country/CountryPage';
import AuthClassicLayout from 'src/layouts/auth/classic';

import { SplashScreen, LoadingScreen } from 'src/components/loading-screen';

const Page404 = lazy(() => import('src/pages/404'));
const LoginPage = lazy(() => import('src/pages/auth/login'));
const RegisterPage = lazy(() => import('src/pages/auth/register'));

// ----------------------------------------------------------------------

export default function Router() {
  const role = 'super_admin';

  const publicRoutes = [
    {
      element: (
        <CompactLayout>
          <Outlet />
        </CompactLayout>
      ),
      children: [
        { path: 'new', element: 'pubic', index: true },

        { path: '404', element: <Page404 /> },
        { path: '*', element: <Navigate to="/404" /> },
      ],
    },
  ];

  const authRoutes = [
    {
      path: 'auth',
      element: (
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      ),

      children: [
        {
          path: 'login',
          element: (
            <AuthClassicLayout>
              <LoginPage />
            </AuthClassicLayout>
          ),
        },

        {
          path: 'register',
          element: (
            <AuthClassicLayout title="Manage the job more effectively with Minimal">
              <RegisterPage />
            </AuthClassicLayout>
          ),
        },

        {
          path: 'logout',
          element: <LogoutPage />,
        },

        { path: '404', element: <Page404 /> },
        { path: '*', element: <Navigate to="/404" /> },
      ],
    },
  ];

  const routesList = [
    {
      path: '/dashboard',
      element: (
        <AuthGuard>
          <DashboardLayout>
            <Suspense fallback={<LoadingScreen />}>
              <Outlet />
            </Suspense>
          </DashboardLayout>
        </AuthGuard>
      ),
      children: [
        { element: <Navigate to="/dashboard/app" />, index: true },
        { path: 'app', element: 'app' },
        { path: 'one', element: <div>One</div> },
        { path: 'two', element: <div>One</div> },
        { path: 'one', element: <div>One</div> },

        // { path: 'app', element: role === 'super_admin' ? <DashboardAdminApp /> : <DashboardEmployeeApp /> },
        // { path: 'profile', element: <ProfilePage /> },

        { path: '404', element: <Page404 /> },
        { path: '*', element: <Navigate to="/dashboard/404" /> },
      ],
    },

    // handle notfound routes
    {
      path: '/',
      element: <Navigate to="/auth/login" replace />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ];

  const adminRoutes = [
    // PartnerType
    {
      path: 'partnerType',
      element: 'asd',
    },
    {
      path: 'country',
      element: <CountryPage />,
    },
  ];

  const handleRouteByRoles = () => {
    switch (role) {
      case 'super_admin': {
        const modifiedRoute = routesList?.map((route) =>
          route.path === '/dashboard'
            ? {
                ...route,
                children: [...route.children, ...adminRoutes],
              }
            : route
        );
        return modifiedRoute;
      }

      default:
        return routesList;
    }
  };

  return useRoutes([
    {
      path: '/',
      element: <Navigate to="/dashboard/app" replace />,
    },

    ...handleRouteByRoles(),
    ...publicRoutes,
    ...authRoutes,

    // No match 404
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
