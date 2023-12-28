import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import SalePage from 'src/pages/Sale/Sale';
import CompactLayout from 'src/layouts/compact';
import SchoolPage from 'src/pages/School/School';
import LogoutPage from 'src/pages/auth/logoutPage';
import roleBg from 'src/assets/other/set-role1.jpg';
import PartnerPage from 'src/pages/Partner/Partner';
import ConfirmRole from 'src/pages/auth/confirmRole';
import SaleItemPage from 'src/pages/SaleItem/SaleItem';
import AuthRoleLayout from 'src/layouts/auth/set_role';
import CountryPage from 'src/pages/Country/CountryPage';
import AuthClassicLayout from 'src/layouts/auth/classic';
import LabModelPage from 'src/pages/LabModel/LabModelPage';
import SaleDetailsPage from 'src/pages/Sale/SaleUpdatePage';
import SchoolUserPage from 'src/pages/SchoolUser/SchoolUserPage';
import SchoolDetailsPage from 'src/pages/School/SchoolUpdatePage';
import PartnerTypePage from 'src/pages/PartnerType/PartnerTypePage';
import SaleItemDetailsPage from 'src/pages/SaleItem/SaleItemUpdatePage';
import PartnerProfileView from 'src/pages/Partner/partner-profile-view';
import SaleItemSingleViewPage from 'src/pages/SaleItem/SaleItemSingleViewPage';

import { SplashScreen } from 'src/components/loading-screen';

const Page404 = lazy(() => import('src/pages/404'));
const LoginPage = lazy(() => import('src/pages/auth/login'));
const RegisterPage = lazy(() => import('src/pages/auth/register'));

const publicRoutes = [
  {
    element: (
      <CompactLayout>
        <Outlet />
      </CompactLayout>
    ),
    children: [
      { path: 'partner-registration', element: 'pubic' },
      { path: 'school-registration', element: 'pubic' },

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
        path: 'select-user-role',
        element: (
          <AuthRoleLayout image={roleBg}>
            <ConfirmRole />
          </AuthRoleLayout>
        ),
      },

      {
        path: 'register',
        element: (
          <AuthClassicLayout title="">
            <RegisterPage />
          </AuthClassicLayout>
        ),
      },

      {
        path: 'logout',
        element: <LogoutPage />,
      },

      { path: '404', element: <Page404 isInner /> },
      { path: '*', element: <Navigate to="/404" /> },
    ],
  },
];

// super admin
const adminRoutes = [
  {
    path: 'country',
    element: <CountryPage />,
  },
  {
    path: 'partner-type',
    element: <PartnerTypePage />,
  },

  // partner
  {
    path: 'partner',
    element: <PartnerPage />,
  },
  { path: 'partner/:id', element: <PartnerProfileView /> },

  {
    path: 'saleItem',
    element: <SaleItemPage />,
  },
  { path: 'saleItem/update/:id', element: <SaleItemDetailsPage /> },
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

  // school
  {
    path: 'school',
    element: <SchoolPage />,
  },
  {
    path: 'schoolUser',
    element: <SchoolUserPage />,
  },
  { path: 'school/:id', element: <SchoolDetailsPage /> },
];

// partner
const partnerRoutes = [
  {
    path: 'sale',
    element: <SalePage />,
  },
  {
    path: 'earnings',
    element: 'Earning List',
  },
  {
    path: 'school',
    element: <SchoolPage />,
  },
  {
    path: 'course',
    element: 'course all list',
  },
  {
    path: 'kit',
    element: 'kit all list',
  },
];

// school user (school admin)
const schoolUserRoutes = [
  {
    path: 'school/update',
    element: 'update my school details',
  },
  {
    path: 'course',
    element: 'all course of this school',
  },
  {
    path: 'course/:id',
    element: 'single view of this course like udemy',
  },
  {
    path: 'class',
    element: 'class all list with table',
  },
];

export { authRoutes, adminRoutes, publicRoutes, partnerRoutes, schoolUserRoutes };
