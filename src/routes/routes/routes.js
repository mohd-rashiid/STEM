import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import AuthGuard from 'src/auth/guard/auth-guard';
import SimpleLayout from 'src/layouts/auth/simple';
import roleBg from 'src/assets/other/set-role1.jpg';
import partnerBg from 'src/assets/other/partner.jpg';
import ConfirmRole from 'src/pages/auth/confirmRole';
import AuthRoleLayout from 'src/layouts/auth/setRole';
import AuthClassicLayout from 'src/layouts/auth/classic';

import { SplashScreen } from 'src/components/loading-screen';

import PartnerRegistration from 'src/sections/auth/partnerRegistration';

const SalePage = lazy(() => import('src/pages/Sale/Sale-list-view'));
const CompactLayout = lazy(() => import('src/layouts/compact'));
const CoursePage = lazy(() => import('src/pages/Course/Course-list-view'));
const SchoolPage = lazy(() => import('src/pages/School/School-list-view'));
const LogoutPage = lazy(() => import('src/pages/auth/logoutPage'));
const PartnerPage = lazy(() => import('src/pages/Partner/Partner'));
const CountryPage = lazy(() => import('src/pages/Country/CountryPage'));
const LabModelPage = lazy(() => import('src/pages/LabModel/LabModelPage'));
const SaleDetailsPage = lazy(() => import('src/pages/Sale/SaleUpdatePage'));
const SchoolUserPage = lazy(() => import('src/pages/SchoolUser/SchoolUserPage'));
const SchoolDetailsPage = lazy(() => import('src/pages/School/SchoolUpdatePage'));
const PartnerTypePage = lazy(() => import('src/pages/PartnerType/PartnerTypePage'));
const SchoolSingleViewPage = lazy(() => import('src/pages/School/SchoolSingleView'));
const PartnerProfileView = lazy(() => import('src/pages/Partner/partner-profile-view'));
const EarningPage = lazy(() => import('src/pages/Earning/Earning-list-view'));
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
          <AuthGuard>
            <AuthRoleLayout image={roleBg}>
              <ConfirmRole />
            </AuthRoleLayout>
          </AuthGuard>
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

      {
        path: 'partner-registration',
        element: (
          <SimpleLayout image={partnerBg}>
            <PartnerRegistration />
          </SimpleLayout>
        ),
      },
      { path: 'school-registration', element: 'pubic' },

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
  { path: 'school/update/:id', element: <SchoolDetailsPage /> },
  { path: 'school/singleView/:id', element: <SchoolSingleViewPage /> },
];

// partner
const partnerRoutes = [
  {
    path: 'sale',
    element: <SalePage />,
  },
  {
    path: 'earnings',
    element: <EarningPage />,
  },
  {
    path: 'school',
    element: <SchoolPage />,
  },
  {
    path: 'course',
    element: <CoursePage />,
  },
  { path: 'sale/:id', element: <SaleDetailsPage /> },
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
