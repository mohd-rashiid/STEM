import { map } from 'lodash';
import PropType from 'prop-types';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { orange } from '@mui/material/colors';
import { Avatar, Button } from '@mui/material';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import HandshakeIcon from '@mui/icons-material/Handshake';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';

import { paths } from 'src/routes/routes/paths';

import { useSetRole, useGetRoles } from 'src/hooks/useHandleSessions';

import { CLIENT_NAME } from 'src/config-global';
import { activeSnack } from 'src/server/store/common';

export const handleIcons = (role) => {
  switch (role) {
    case 'school_user':
      return <SchoolIcon />;
    case 'partner':
      return <HandshakeIcon />;
    case 'teacher':
      return <CastForEducationIcon />;
    case 'instructor':
      return <ManageAccountsIcon />;
    case 'student':
      return <PersonIcon />;

    default:
      return '';
  }
};
// ----------------------------------------------------------------------

export default function ConfirmRoleView({ minimal }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { role: selectedRole } = useGetRoles();

  const { error, loading, account, schoolUserProfile } = useSelector((state) => ({
    error: state.auth.error,
    loading: state.auth.loginLoading,
    account: state.auth.user,
    schoolUserProfile: state.schoolUser.schoolUserProfile,
  }));

  const [currentRole, setCurrentRole] = useState();

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="subtitle1" color="green">
        You have successfully logged in.
      </Typography>
      <Stack>
        <Typography variant="h6" color="">
          Please select your role{' '}
        </Typography>
        <Typography variant="p">
          As you have multiple roles in {CLIENT_NAME}, kindly choose a role to proceed further.
        </Typography>
      </Stack>
    </Stack>
  );

  const handleSetRole = () => {
    if (!currentRole) {
      dispatch(activeSnack({ type: 'error', message: 'Please select any role to continue' }));
    } else {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useSetRole(currentRole); // never delete
      console.log(schoolUserProfile?.is_onboarded, currentRole);
      if (
        schoolUserProfile?._id &&
        currentRole === 'school_user' &&
        !schoolUserProfile?.is_onboarded
      ) {
        navigate(paths.dashboard.onBoarding);
      } else if (currentRole === 'partner') {
        navigate(paths.dashboard.root);
      } else {
        navigate(paths.dashboard.root);
      }
    }
  };

  const availableUserRoles = account?.user_roles?.map((item, key) => ({
    role: item,
    label: item?.replace('_', ' '),
    id: key,
    icon: handleIcons(item),
  }));

  useEffect(() => {
    if (selectedRole) {
      setCurrentRole(selectedRole);
    }
  }, [selectedRole]);

  const handleChangeRole = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useSetRole(currentRole);
    navigate(paths.dashboard.root);
  };

  const renderForm = (
    <Stack spacing={2.5}>
      <Stack flexDirection="row" spacing={2}>
        {map(availableUserRoles, (role, key) => (
          <Button
            onClick={() => setCurrentRole(role?.role)}
            variant="outlined"
            color={currentRole === role?.role ? 'warning' : 'inherit'}
            className="role-select-card"
            key={key}
            sx={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 'fit-content',
              p: 2,
              borderRadius: '8px',
              justifyContent: 'space-between',
            }}
          >
            <Avatar sx={{ bgcolor: orange[500], mb: 1 }} variant="rounded">
              {role.icon}
            </Avatar>
            <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }}>
              {role?.label}
            </Typography>
          </Button>
        ))}
      </Stack>

      {minimal ? (
        <LoadingButton
          fullWidth
          color="inherit"
          size="small"
          type="button"
          variant="contained"
          loading={loading}
          onClick={() => handleChangeRole()}
        >
          Change
        </LoadingButton>
      ) : (
        <LoadingButton
          fullWidth
          color="inherit"
          size="large"
          type="button"
          variant="contained"
          loading={loading}
          onClick={() => handleSetRole()}
        >
          Continue
        </LoadingButton>
      )}
    </Stack>
  );

  return (
    <>
      {!minimal && renderHead}

      {error?.message && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error?.message}
        </Alert>
      )}

      {renderForm}
    </>
  );
}

ConfirmRoleView.propTypes = {
  minimal: PropType.bool,
};
