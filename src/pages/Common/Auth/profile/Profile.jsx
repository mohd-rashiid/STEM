import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import DateRangeIcon from '@mui/icons-material/DateRange';
// Import the user icon
import { Box, Card, Typography, ListItemText } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { fDateTime } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function Profile({ member }) {
  const isMobile = useResponsive('sm', 'xs');

  return (
    <Stack gap={3} direction={isMobile ? 'column' : 'row'} width="100%">
      <Stack width='100%'>
        <Card sx={{ p: 3, height: '100%' }}>
          <Typography variant="h6" sx={{ mb: 1, pb: 2 }}>
            About
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Iconify icon="iconoir:phone-solid" width={20} sx={{ mr: 2 }} />{' '}
            <Typography>
              {member?.country_code} {member?.phone}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Iconify icon="mdi:email-outline" width={20} sx={{ mr: 2 }} />
            <Typography>{member?.email} </Typography>
          </Box>
          <Box sx={{ display: 'flex', mb: 1 }}>
            <DateRangeIcon width={20} sx={{ mr: 2 }} />
            <ListItemText
              sx={{
                textAlign: { xs: 'center', md: 'unset' },
              }}
              primary="Joined On"
              secondary={fDateTime(member?.createdAt)}
              primaryTypographyProps={{
                typography: 'body2',
                textAlign: 'left',
              }}
              secondaryTypographyProps={{
                mt: 0.5,
                typography: 'body2',
                color: 'black',
                textAlign: 'left',
              }}
            />
          </Box>
        </Card>
      </Stack>
      {/* <Stack flex={8}>
        <Card sx={{ p: 3, height: '100%'}}>
          <Typography variant="h6" sx={{ mb: 1, pb: 2 }}>
            Permissions
          </Typography>
          <Stack mt={2} gap={2} direction='row'  flexWrap="wrap" >
            {moduleNames?.map((permission, idx) => (
              <Box sx={{width:'fit-content'}} key={idx}>
                <Chip label={toCamelCase(permission)} size="small" variant="outlined" />
              </Box>
            ))}
          </Stack>
        </Card>
      </Stack> */}
    </Stack>
  );
}

Profile.propTypes = {
  member: PropTypes.string,
};
