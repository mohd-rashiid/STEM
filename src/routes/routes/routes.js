import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import MainLayout from 'src/layouts/main';
import picBg from 'src/assets/other/pic.jpg';
import AuthGuard from 'src/auth/guard/auth-guard';
import SimpleLayout from 'src/layouts/auth/simple';
import RegisterLayout from 'src/layouts/auth/registorLayout';
import roleBg from 'src/assets/other/set-role1.jpg';
import AuthLayout from 'src/layouts/auth/authLayout';
// import partnerBg from 'src/assets/other/partner.jpg';
import PartnerBg from 'src/assets/other/partnerBg.png';
import SchoolBg from 'src/assets/other/schoolBg.png';
import AuthRoleLayout from 'src/layouts/auth/setRole';
import AuthClassicLayout from 'src/layouts/auth/classic';
import LoginSchool from 'src/assets/other/LoginSchool.png';
import LoginAdmin from 'src/assets/other/LoginAdmin.png';
import LoginPartner from 'src/assets/other/LoginPartner.png';
import AuthModernCompactLayout from 'src/layouts/auth/modern-compact';
import { paths } from 'src/routes/routes/paths';
import { SplashScreen } from 'src/components/loading-screen';

import CreatePassword from 'src/sections/auth/new-password-view';

const NewPasswordPage = lazy(() => import('src/pages/auth/newPassword'));
const ConfirmRole = lazy(() => import('src/pages/auth/confirmRole'));
const PartnerRegistration = lazy(() => import('src/pages/Partner/PartnerRegistration'));
const SchoolRegistration = lazy(() => import('src/pages/School/SchoolRegistration'));
const LandingPage = lazy(() => import('src/pages/LandingWeb/LandingPage'));
const SalePage = lazy(() => import('src/pages/Sale/sale-list-view'));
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
const PartnerProfileView = lazy(() => import('src/pages/Partner/PartnerProfileView'));
const EarningPage = lazy(() => import('src/pages/Earning/Earning-list-view'));
const Page500 = lazy(() => import('src/pages/500'));
const Page403 = lazy(() => import('src/pages/403'));
const Page404 = lazy(() => import('src/pages/404'));
const LoginPage = lazy(() => import('src/pages/auth/login'));
const RegisterPage = lazy(() => import('src/pages/auth/register'));
const SchoolOldPage = lazy(() => import('src/pages/School/School'));
const PartnerSchoolPage = lazy(() => import('src/pages/School/partnerSchool'));

const publicRoutes = [
  {
    element: (
      <MainLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </MainLayout>
    ),
    children: [{ path: 'landing', element: <LandingPage /> }],
  },
  {
    element: (
      <CompactLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </CompactLayout>
    ),
    children: [
      { path: '500', element: <Page500 /> },
      { path: '404', element: <Page404 /> },
      { path: '403', element: <Page403 /> },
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
        element: <Outlet />,
        children: [
          {
            path: 'admin',
            element: (
              <AuthLayout
                image={LoginAdmin}
                title="Authenticate as an administrator"
                userRole="admin"
              >
                <LoginPage role="Admin" />
              </AuthLayout>
            ),
          },
          {
            path: 'partner',
            element: (
              <AuthLayout
                image={LoginPartner}
                title="Authenticate as an partner"
                userRole="partner"
              >
                <LoginPage role="Partner" />
              </AuthLayout>
            ),
          },
          {
            path: 'school',
            element: (
              <AuthLayout
                image={LoginSchool}
                title="Authenticate as an school admin"
                userRole="school"
              >
                <LoginPage role="School" />
              </AuthLayout>
            ),
          },
        ],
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
        path: 'create-password/:type/:token',
        element: (
          <AuthModernCompactLayout>
            <NewPasswordPage />
          </AuthModernCompactLayout>
        ),
      },

      {
        path: 'partner-registration',
        element: (
          <RegisterLayout
            name="Partner"
            image={PartnerBg}
            text="Join us in our mission to empower future innovators and technologists. As a partner, will have the opportunity to collaborate, contribute, and make a meaningful impact inthe world of coding, robotics, and technology education. Together, we can shape the future."
            route={paths.auth.login_partner}
          >
            <PartnerRegistration />
          </RegisterLayout>
        ),
      },
      {
        path: 'school-registration',
        element: (
          // <SimpleLayout name="School" image={picBg}>
          <RegisterLayout
            name="School"
            image={SchoolBg}
            text="Empower your students with cutting-edge technology education. Register your school to unlock a world of possibilities in coding, robotics, and beyond."
            route={paths.auth.login_school}
          >
            <SchoolRegistration />
          </RegisterLayout>
        ),
      },
      {
        path: 'create-password/:id',
        element: <CreatePassword />,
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
    path: 'schoolOld',
    element: <SchoolOldPage />,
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
    path: 'partner-school',
    element: <PartnerSchoolPage />,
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
