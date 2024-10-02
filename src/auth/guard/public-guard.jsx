import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useGetRoles, useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import { getStudentProfile } from 'src/server/api/auth';

import { SplashScreen } from 'src/components/loading-screen';

export default function PublicGuard({ children, isProtected }) {
  const { loading } = useSelector((state) => ({
    loading: state.auth.loginLoading,
  }));

  return (
    <>{loading ? <SplashScreen /> : <Container isProtected={isProtected}> {children}</Container>}</>
  );
}

PublicGuard.propTypes = {
  children: PropTypes.node,
  isProtected: PropTypes.bool,
};

// ----------------------------------------------------------------------

function Container({ children, isProtected }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { role } = useGetRoles();

  const { token } = useGetToken(TOKEN_PREFIX);
  const [checked, setChecked] = useState(false);

  const check = useCallback(() => {
    if (isProtected) {
      if (!token) {
        router.replace(paths.public.academy_landing);
      } else {
        setChecked(true);
      }
    }
  }, [isProtected, router, token]);

  useEffect(() => {
    const credentials = {
      enqueueSnackbar,
    };
    if (role === 'student' && token) {
      dispatch(getStudentProfile(credentials));
    }
  }, [dispatch, enqueueSnackbar, role, token]);

  useEffect(() => {
    if (isProtected) {
      check();
    } else {
      setChecked(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!checked) {
    return null;
  }

  return <>{children}</>;
}

Container.propTypes = {
  children: PropTypes.node,
  isProtected: PropTypes.bool,
};
