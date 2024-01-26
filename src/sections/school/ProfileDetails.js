import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import { CardMedia, Typography, CardContent } from '@mui/material';

import { fNumber } from 'src/utils/format-number';

import { _socials } from 'src/_mock';

import Iconify from 'src/components/iconify';

import labModel1 from '../../assets/labModel/img1.png';

// ----------------------------------------------------------------------

export default function ProfileDetails({ info }) {
  const contactDetails = [
    {
      name: '9846500891',
      icon: 'eva:phone-fill',
    },
    {
      name: '9846500891',
      icon: 'eva:email-fill',
    },
  ];

  const addressDetails = [
    'Address Line 1',
    'Address Line 2',
    'District, State',
    'Zip code',
    'State',
  ];

  const renderFollows = (
    <Card sx={{ py: 3, textAlign: 'center', typography: 'h4' }}>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />}
      >
        <Stack width={1}>
          {fNumber(info.totalFollowers)}
          <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
            Classes
          </Box>
        </Stack>

        <Stack width={1}>
          {fNumber(info.totalFollowing)}
          <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
            Divisions
          </Box>
        </Stack>
      </Stack>
    </Card>
  );

  const labModel = (
    <Card sx={{ width: '100%', minHeight: '148px', marginRight: '24px' }}>
      <CardMedia component="img" height="250" image={labModel1} alt="green iguana" />
      <CardContent>
        <Typography fontSize={15} fontWeight={600} component="div">
          Lab Model 1
        </Typography>
        <Typography fontSize={13} fontWeight={400} pt={2} color="text.secondary" width="75%">
          31 Nov 2022 My Life, My Job, My Career: How 7 Simple Event Helped Me Succeed
        </Typography>
      </CardContent>
    </Card>
  );

  const renderContact = (
    <Card>
      <CardHeader title="Contact Details" />
      <Stack spacing={2} sx={{ p: 3 }}>
        {contactDetails?.map((item, key) => (
          <Stack
            key={key}
            spacing={2}
            direction="row"
            sx={{ wordBreak: 'break-all', typography: 'body2' }}
          >
            <Iconify
              icon={item?.icon}
              width={20}
              sx={{
                flexShrink: 0,
                color: '#1877F2',
              }}
            />
            <Typography fontWeight={400} fontSize={14}>
              {item?.name}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Card>
  );

  const renderSocials = (
    <Card>
      <CardHeader title="Social Links" />

      <Stack spacing={2} sx={{ p: 3 }}>
        {_socials.map((link) => (
          <Stack
            key={link.name}
            spacing={2}
            direction="row"
            sx={{ wordBreak: 'break-all', typography: 'body2' }}
          >
            <Iconify
              icon={link.icon}
              width={24}
              sx={{
                flexShrink: 0,
                color: link.color,
              }}
            />
            <Link color="inherit">
              {link.value === 'facebook' && info.socialLinks.facebook}
              {link.value === 'instagram' && info.socialLinks.instagram}
              {link.value === 'linkedin' && info.socialLinks.linkedin}
              {link.value === 'twitter' && info.socialLinks.twitter}
            </Link>
          </Stack>
        ))}
      </Stack>
    </Card>
  );

  const renderAddress = (
    <Card>
      <CardHeader title="School Address" />
      <Stack spacing={2} sx={{ p: 3 }}>
        {addressDetails?.map((item, key) => (
          <Stack
            key={key}
            spacing={2}
            direction="row"
            sx={{ wordBreak: 'break-all', typography: 'body2' }}
          >
            <Typography fontWeight={400} fontSize={14}>
              {item}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Card>
  );

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={4}>
        <Stack spacing={3}>
          {renderContact}

          {renderSocials}
        </Stack>
      </Grid>
      <Grid xs={12} md={4}>
        <Stack spacing={3}>
          {renderFollows}

          {labModel}
        </Stack>
      </Grid>
      <Grid xs={12} md={4}>
        <Stack spacing={3}>{renderAddress}</Stack>
      </Grid>
    </Grid>
  );
}

ProfileDetails.propTypes = {
  info: PropTypes.object,
};
