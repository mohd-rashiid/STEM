import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import ListItemText from '@mui/material/ListItemText';
import { alpha, useTheme } from '@mui/material/styles';

import { bgGradient } from 'src/theme/css';

// ----------------------------------------------------------------------

export default function ProfileCover({
  name,
  avatarUrl,
  phone,
  coverUrl,
  designation,
  email,
  code,
}) {
  const theme = useTheme();
  // const mergedContactAndCountryCode = `${code} ${phone}`;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        ...bgGradient({
          color: alpha('#0a0909cc', 0.1),
          imgUrl: coverUrl,
        }),
        height: 1,
        color: 'common.white',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'column' }}
        sx={{
          // left: { md: 24 },
          // bottom: { md: 24 },
          zIndex: { md: 10 },
          pt: { xs: 6, md: 0 },
          position: { md: 'absolute' },
        }}
      >
        <Avatar
          alt={name}
          src={avatarUrl}
          sx={{
            mx: 'auto',
            width: { xs: 50, md: 60 },
            height: { xs: 50, md: 60 },
            border: `solid 2px ${theme.palette.common.white}`,
          }}
        >
          {name?.charAt(0).toUpperCase()}
        </Avatar>

        <ListItemText
          sx={{
            mt: 3,
            textAlign: { xs: 'center', md: 'unset' },
          }}
          primary={`${name} `}
          secondary={designation}
          // secondary={
          //   <Typography
          //       component="span"
          //       variant="body2"
          //       sx={{ opacity: 0.7, display: 'block', mt: 0.5 }}
          //     >
          //       {email}
          //     </Typography>
          // }
          primaryTypographyProps={{
            typography: 'h4',
            textAlign: 'center',
          }}
          secondaryTypographyProps={{
            textAlign: 'center',
          }}
        />
      </Stack>
    </Box>
  );
}

ProfileCover.propTypes = {
  avatarUrl: PropTypes.string,
  coverUrl: PropTypes.string,
  name: PropTypes.string,
  phone: PropTypes.string,
  code: PropTypes.string,
  designation: PropTypes.string,
  email: PropTypes.string,
};
