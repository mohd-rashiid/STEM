import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { SplashScreen, LoadingScreen } from 'src/components/loading-screen';

const SalePage = lazy(() => import('src/pages/Sale/Sale'));
const CompactLayout = lazy(() => import('src/layouts/compact'));
const SchoolPage = lazy(() => import('src/pages/School/School'));
const AuthGuard = lazy(() => import('src/auth/guard/auth-guard'));
const LogoutPage = lazy(() => import('src/pages/auth/logoutPage'));
const DashboardLayout = lazy(() => import('src/layouts/dashboard'));
const PartnerPage = lazy(() => import('src/pages/Partner/Partner'));
const SaleItemPage = lazy(() => import('src/pages/SaleItem/SaleItem'));
const CountryPage = lazy(() => import('src/pages/Country/CountryPage'));
const AuthClassicLayout = lazy(() => import('src/layouts/auth/classic'));
const LabModelPage = lazy(() => import('src/pages/LabModel/LabModelPage'));
const SaleDetailsPage = lazy(() => import('src/pages/Sale/SaleUpdatePage'));
const SchoolUserPage = lazy(() => import('src/pages/SchoolUser/SchoolUserPage'));
const SchoolDetailsPage = lazy(() => import('src/pages/School/SchoolUpdatePage'));
const PartnerTypePage = lazy(() => import('src/pages/PartnerType/PartnerTypePage'));
const SchoolSingleViewPage = lazy(() => import('src/pages/School/SchoolSingleView'));
const DashboardAdminApp = lazy(() => import('src/pages/dashboard/DashboardAdminApp'));
const SaleItemDetailsPage = lazy(() => import('src/pages/SaleItem/SaleItemUpdatePage'));
const PartnerProfileView = lazy(() => import('src/pages/Partner/partner-profile-view'));
const SaleItemSingleViewPage = lazy(() => import('src/pages/SaleItem/SaleItemSingleViewPage'));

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
    { path: 'partner/:id', element: <PartnerProfileView /> },

    {
      path: 'saleItem',
      element: <SaleItemPage />,
    },
    { path: 'saleItem/:id', element: <SaleItemDetailsPage /> },
    { path: 'saleItem/singleView/:id', element: <SaleItemSingleViewPage /> },

    {
      path: 'sale',
      element: <SalePage />,
    },
    { path: 'sale/:id', element: <SaleDetailsPage /> },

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
    { path: 'school/:id', element: <SchoolDetailsPage /> },
    { path: 'school/singleView/:id', element: <SchoolSingleViewPage /> },
    // { path: 'partner/:id', element: <PartnerDetailsPage /> },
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
