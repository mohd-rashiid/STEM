import React from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

import { useRouter } from 'src/routes/hooks';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { SplashScreen } from 'src/components/loading-screen';

export default function OnBoardingGuard({ children }) {
  const { role } = useGetRoles();
  const router = useRouter();

  const { schoolUserProfile, loading } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    loading: state.auth.loginLoading,
  }));

  console.log(schoolUserProfile?.is_on_boarding);
  React.useEffect(() => {
    if (role === 'school_user' && schoolUserProfile?._id && schoolUserProfile?.is_on_boarding === false) {
      router.push('/on-boarding');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schoolUserProfile]);

  return loading ? <SplashScreen /> : children;
}

OnBoardingGuard.propTypes = {
  children: PropTypes.node,
};

