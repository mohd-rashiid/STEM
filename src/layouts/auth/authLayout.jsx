import PropTypes from 'prop-types';

import { Grid } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import LogoLg from 'src/components/logo/logoLg';

// ----------------------------------------------------------------------

export default function AuthClassicLayoutModified({ children, image, title, userRole }) {
  const mdUp = useResponsive('up', 'md');

  const renderContent = (
    <Stack
      sx={{
        width: 1,
        mx: 'auto',
        maxWidth: 580,
        px: { xs: 2, md: 10 },
      }}
    >
      {children}
    </Stack>
  );
  const logo = (
    <Grid container spacing={2} alignItems="center" justifyContent="space-between">
      <Grid item>
        <LogoLg
          color="light"
          sx={{
            zIndex: 9,
            m: { xs: 2, md: 5 },
          }}
        />
      </Grid>
    </Grid>
  );
  const renderSection = (
    <Stack flexGrow={0.5} spacing={5} alignItems="center" justifyContent="center">
      <Stack sx={{ justifyContent: 'flex-start', paddingLeft: '8rem' }}>
        <Typography
          sx={{
            maxWidth: 400,
            fontWeight: '700',
            textAlign: 'left',
            color: 'white',
            fontSize: '42px',
          }}
        >
          Hey, Welcome back
        </Typography>
        {userRole === 'school' ? (
          <Typography variant="body1" sx={{ maxWidth: 400, textAlign: 'justify', color: 'white' }}>
            <Typography variant="h6" pb={2} pt={1}>
              Experience Our Lab For Free!
            </Typography>
            Skill-Based Education : Future of EducationDive into a creative space, the launch pad
            for mastering future technologies like Artificial Intelligence, Robotics, and Coding.
            Gain complete access to training materials and on-demand videos with an individual
            school dashboard.
          </Typography>
        ) : (
          <Typography variant="body1" sx={{ maxWidth: 400, textAlign: 'justify', color: 'white' }}>
            {`Greetings, esteemed Administrator! Your presence is pivotal in navigating the realm of our
          system. Please proceed by entering your designated credentials to unlock access to the
          administrative panel.`}
          </Typography>
        )}
      </Stack>
    </Stack>
  );

  return (
    <Stack
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${image})`,
        // alignItems: 'center',
        // justifyContent: 'center',
        // Replace with the path to your image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Stack sx={{ alignItems: 'center', justifyContent: 'center' }}>{logo}</Stack>
      <Stack
        component="main"
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'center' }}
      >
        {mdUp && renderSection}

        {renderContent}
      </Stack>
    </Stack>
  );
}

AuthClassicLayoutModified.propTypes = {
  children: PropTypes.node,
  image: PropTypes.string,
  title: PropTypes.string,
  userRole: PropTypes.string,
};
