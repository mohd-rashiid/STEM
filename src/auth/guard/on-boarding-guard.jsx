import React from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router';

import { useRouter } from 'src/routes/hooks';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { SplashScreen } from 'src/components/loading-screen';

export default function OnBoardingGuard({ children }) {
  const { role } = useGetRoles();
  const router = useRouter();
  const { state: state1 } = useLocation();

  console.log(state1);

  const { schoolUserProfile, loading } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    loading: state.auth.loginLoading,
  }));

  React.useEffect(() => {
    if (state1 !== 'isFromOnBoarding') {
      if (
        role === 'school_user' &&
        schoolUserProfile?._id &&
        schoolUserProfile?.is_onboarded === false
      ) {
        router.push('/on-boarding');
      }
    }
  }, [state1, role, router, schoolUserProfile]);

  return loading ? <SplashScreen /> : children;
}

OnBoardingGuard.propTypes = {
  children: PropTypes.node,
};
