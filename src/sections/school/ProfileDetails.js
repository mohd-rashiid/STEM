import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import { Chip, CardMedia, Typography, CardContent } from '@mui/material';

import { fNumber } from 'src/utils/format-number';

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
    <Card sx={{ py: 3, textAlign: 'center', typography: 'h4', minHeight: '126px' }}>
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
    <Card sx={{ width: '100%', marginRight: '24px', minHeight: '306px' }}>
      <CardMedia component="img" height="160px" image={labModel1} alt="green iguana" />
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
    <Card sx={{ minHeight: '164px' }}>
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

  // const renderSocials = (
  //   <Card>
  //     <CardHeader title="Social Links" />

  //     <Stack spacing={2} sx={{ p: 3 }}>
  //       {_socials.map((link) => (
  //         <Stack
  //           key={link.name}
  //           spacing={2}
  //           direction="row"
  //           sx={{ wordBreak: 'break-all', typography: 'body2' }}
  //         >
  //           <Iconify
  //             icon={link.icon}
  //             width={24}
  //             sx={{
  //               flexShrink: 0,
  //               color: link.color,
  //             }}
  //           />
  //           <Link color="inherit">
  //             {link.value === 'facebook' && info.socialLinks.facebook}
  //             {link.value === 'instagram' && info.socialLinks.instagram}
  //             {link.value === 'linkedin' && info.socialLinks.linkedin}
  //             {link.value === 'twitter' && info.socialLinks.twitter}
  //           </Link>
  //         </Stack>
  //       ))}
  //     </Stack>
  //   </Card>
  // );

  const renderAddress = (
    <Card sx={{ minHeight: '302px' }}>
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
    <>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Stack spacing={3}>
            {renderContact}

            {renderFollows}
          </Stack>
        </Grid>
        <Grid xs={12} md={4}>
          <Stack spacing={3}>{labModel}</Stack>
        </Grid>
        <Grid xs={12} md={4}>
          <Stack spacing={3}>{renderAddress}</Stack>
        </Grid>
      </Grid>
      <Card
        variant="outlined"
        sx={{
          marginRight: '24px',
          marginTop: '40px',
          boxShadow: 'none',
          padding: '28px',
        }}
      >
        <Typography fontSize={18} fontWeight={700} color="#212B36">
          Class and divisions
        </Typography>
        <Stack mt="20px">
          <Stack direction="row" spacing={1} alignItems="center" mb="40px">
            <Chip
              label="Class 1"
              sx={{
                width: 'max-content',
                height: '40px',
                borderRadius: '50px',
                color: 'white',
                backgroundColor: '#007867',
                fontSize: '14px',
                fontWeight: 700,
              }}
            />
            <Typography fontSize="14px" fontWeight={700} pl="12px">
              :
            </Typography>
            <Chip
              label="Division 1"
              className="div-chip"
              sx={{
                width: 'max-content',
                height: '40px',
                borderRadius: '50px',
                color: '#212B36',
                backgroundColor: 'white',
                fontSize: '14px',
                fontWeight: 700,
                border: '1px solid #919EAB52',
                marginLeft: '12px',
                '&:hover': {
                  backgroundColor: 'white',
                },
              }}
            />
          </Stack>
        </Stack>
      </Card>
    </>
  );
}

ProfileDetails.propTypes = {
  info: PropTypes.object,
};
