import { map } from 'lodash';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { orange } from '@mui/material/colors';
import { Avatar, Button } from '@mui/material';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import SchoolIcon from '@mui/icons-material/School';
import HandshakeIcon from '@mui/icons-material/Handshake';

import { paths } from 'src/routes/routes/paths';

import { useSetRole } from 'src/hooks/useHandleSessions';

import { CLIENT_NAME } from 'src/config-global';
import { activeSnack } from 'src/server/store/common';

// ----------------------------------------------------------------------

export default function ConfirmRoleView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { error, loading } = useSelector((state) => ({
    error: state.auth.error,
    loading: state.auth.loginLoading,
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

  const userRoles = [
    {
      role: 'school_user',
      label: 'School User',
      id: '01',
      icon: <SchoolIcon />,
    },
    {
      role: 'partner',
      label: 'Partner',
      id: '02',
      icon: <HandshakeIcon />,
    },
  ];

  const handleSetRole = () => {
    if (!currentRole) {
      dispatch(activeSnack({ type: 'error', message: 'Please select any role to continue' }));
    } else {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useSetRole(currentRole);
      navigate(paths.dashboard.root);
    }
  };

  const renderForm = (
    <Stack spacing={2.5}>
      <Stack flexDirection="row" spacing={2}>
        {map(userRoles, (role, key) => (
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
            <Typography variant="subtitle2">{role?.label}</Typography>
          </Button>
        ))}
      </Stack>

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
    </Stack>
  );

  return (
    <>
      {renderHead}

      {error?.message && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error?.message}
        </Alert>
      )}

      {renderForm}
    </>
  );
}
