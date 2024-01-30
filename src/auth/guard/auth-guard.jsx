import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useGetRoles, useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import { getUserProfile } from 'src/server/api/auth';
import { getPartnerProfile } from 'src/server/api/partner';
import { getSchoolUserProfile } from 'src/server/api/schoolUser';

import { SplashScreen } from 'src/components/loading-screen';

export default function AuthGuard({ children }) {
  const { loading } = useSelector((state) => ({
    loading: state.auth.loginLoading,
  }));

  return <>{loading ? <SplashScreen /> : <Container> {children}</Container>}</>;
}

AuthGuard.propTypes = {
  children: PropTypes.node,
};

// ----------------------------------------------------------------------

function Container({ children }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { role, successRole } = useGetRoles();

  const { token } = useGetToken(TOKEN_PREFIX);
  const [checked, setChecked] = useState(false);

  // console.log(token);

  const check = useCallback(() => {
    if (!token) {
      router.replace(paths.public.landing);
    } else {
      setChecked(true);
      const credentials = {
        enqueueSnackbar,
      };

      dispatch(getUserProfile(credentials));
      if (role === 'partner' && successRole) {
        dispatch(getPartnerProfile(credentials));
      }

      // school user 
      if (role === 'school_user' && successRole) {
        dispatch(getSchoolUserProfile(credentials));
      }
    }
  }, [dispatch, enqueueSnackbar, role, router, successRole, token]);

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
