import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import { useGetRoles, } from 'src/hooks/useHandleSessions';

import SalePage from 'src/pages/Sale/Sale';
import CompactLayout from 'src/layouts/compact';
import SchoolPage from 'src/pages/School/School';
import AuthGuard from 'src/auth/guard/auth-guard';
import LogoutPage from 'src/pages/auth/logoutPage';
import DashboardLayout from 'src/layouts/dashboard';
import PartnerPage from 'src/pages/Partner/Partner';
import SaleItemPage from 'src/pages/SaleItem/SaleItem';
import CountryPage from 'src/pages/Country/CountryPage';
import AuthClassicLayout from 'src/layouts/auth/classic';
import LabModelPage from 'src/pages/LabModel/LabModelPage';
import SaleDetailsPage from 'src/pages/Sale/SaleUpdatePage';
import SchoolUserPage from 'src/pages/SchoolUser/SchoolUserPage';
import SchoolDetailsPage from 'src/pages/School/SchoolUpdatePage';
import PartnerTypePage from 'src/pages/PartnerType/PartnerTypePage';
import DashboardAdminApp from 'src/pages/dashboard/DashboardAdminApp';
import SaleItemDetailsPage from 'src/pages/SaleItem/SaleItemUpdatePage';
import PartnerProfileView from 'src/pages/Partner/partner-profile-view';
import SaleItemSingleViewPage from 'src/pages/SaleItem/SaleItemSingleViewPage';

import { SplashScreen, LoadingScreen } from 'src/components/loading-screen';

const Page404 = lazy(() => import('src/pages/404'));
const LoginPage = lazy(() => import('src/pages/auth/login'));
const RegisterPage = lazy(() => import('src/pages/auth/register'));

// ----------------------------------------------------------------------

export default function Router() {
  const { role } = useGetRoles();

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
        { path: 'app', element: role === 'super_admin' ? <DashboardAdminApp /> : '' },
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
    {
      path: 'country',
      element: <CountryPage />,
    },
    {
      path: 'partner-type',
      element: <PartnerTypePage />,
    },
    {
      path: 'partner',
      element: <PartnerPage />,
    },
    { path: 'partner/:name', element: <PartnerProfileView /> },

    {
      path: 'saleItem',
      element: <SaleItemPage />,
    },
    { path: 'saleItem/:name', element: <SaleItemDetailsPage /> },
    { path: 'saleItem/singleView/:name', element: <SaleItemSingleViewPage /> },

    {
      path: 'sale',
      element: <SalePage />,
    },
    { path: 'sale/:name', element: <SaleDetailsPage /> },

    {
      path: 'labModel',
      element: <LabModelPage />,
    },
    {
      path: 'school',
      element: <SchoolPage />,
    },
    {
      path: 'schoolUser',
      element: <SchoolUserPage />,
    },
    { path: 'school/:name', element: <SchoolDetailsPage /> },
    // { path: 'partner/:name', element: <PartnerDetailsPage /> },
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
