import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { useState, useEffect, useCallback } from 'react';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { SplashScreen } from 'src/components/loading-screen';

export default function OnBoardingGuard({ children }) {
  const { loading, dashLoading } = useSelector((state) => ({
    loading: state.auth.loginLoading,
    dashLoading: state.dashboard.loading,

  }));

  return <>{(loading || dashLoading) ? <SplashScreen /> : <Container> {children}</Container>}</>;
}

OnBoardingGuard.propTypes = {
  children: PropTypes.node,
};

// ----------------------------------------------------------------------

function Container({ children }) {
  const navigate = useNavigate();
  const { role, successRole } = useGetRoles();
  const [checked, setChecked] = useState(false);
  const { schoolUserProfile } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
  }));

  const check = useCallback(() => {
    if (role === 'school_user' && successRole) {
      if (schoolUserProfile?.is_on_boarding) {
        setChecked(true);
      } else navigate(paths.dashboard.onBoarding);
    } else {
      setChecked(true)
    }
  }, [role, successRole, schoolUserProfile?.is_on_boarding, navigate]);

  useEffect(() => {
    check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!checked) {
    return null;
  }

  return <>{children}</>;
}

Container.propTypes = {
  children: PropTypes.node,
};
