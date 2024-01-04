import { m } from 'framer-motion';
import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Tooltip } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import { alpha } from '@mui/material/styles';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useMockedUser } from 'src/hooks/use-mocked-user';

import { varHover } from 'src/components/animate';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { useEffect } from 'react';
import { getAuthenticatedUserApi } from 'src/server/api/auth';
import { useDispatch, useSelector } from 'react-redux';

// ----------------------------------------------------------------------

const OPTIONS = [
  {
    label: 'Home',
    linkTo: '/',
  },
  {
    label: 'Profile',
    linkTo: '/#1',
  },
  {
    label: 'Settings',
    linkTo: '/#2',
  },
];

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const router = useRouter();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { account } = useSelector((state) => ({
    account: state.auth.user,
  }));

  const { user } = useMockedUser();
  console.log(account);

  const popover = usePopover();

  const signOff = async () => {
    popover.onClose();
    navigate(paths.auth.logout);
  };

  // useEffect(() => {
  //   const credentials = {
  //     dispatch,
  //   };

  //   dispatch(getAuthenticatedUserApi(credentials));
  // }, []);
  // useEffect(() => {
  //   const credentials = {
  //     dispatch,
  //   };
  //   dispatch(getAuthenticatedUserApi(credentials));
  // }, [dispatch]);

  const logout = () => {
    popover.onClose();
    navigate(paths.auth.login);
    sessionStorage.clear();
  };

  const handleClickItem = (path) => {
    popover.onClose();
    router.push(path);
  };

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        onClick={popover.onOpen}
        sx={{
          width: 40,
          height: 40,
          background: (theme) => alpha(theme.palette.grey[500], 0.08),
          ...(popover.open && {
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
          }),
        }}
      >
        <Avatar
          src={user?.photoURL}
          alt={user?.displayName}
          sx={{
            width: 36,
            height: 36,
            border: (theme) => `solid 2px ${theme.palette.background.default}`,
          }}
        >
          {user?.displayName?.charAt(0).toUpperCase()}
        </Avatar>
      </IconButton>

      <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 200, p: 0 }}>
        <Box sx={{ p: 2, pb: 1.5 }}>
          <Typography variant="subtitle2" noWrap>
            {user?.displayName}
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
            {user?.email}
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Stack sx={{ p: 1 }}>
          {OPTIONS.map((option) => (
            <MenuItem key={option.label} onClick={() => handleClickItem(option.linkTo)}>
              {option.label}
            </MenuItem>
          ))}
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem sx={{ m: 1, fontWeight: 'fontWeightBold', color: 'error.main' }} onClick={logout}>
          Logout
        </MenuItem>
        <Tooltip title="Logout from all device">
          <MenuItem id="signOffId" onClick={signOff} sx={{ m: 1 }}>
            Sign Off
          </MenuItem>
        </Tooltip>
      </CustomPopover>
    </>
  );
}
