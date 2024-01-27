import { useSelector } from 'react-redux';

import { Grid } from '@mui/material';

// ----------------------------------------------------------------------
const SPACING = 2;
export default function OverviewAppView() {
  const { dashboardData } = useSelector((state) => ({
    dashboardData: state.dashboard.dashboardData,
  }));
  console.log(dashboardData);
  return (
    <Grid container spacing={SPACING} disableEqualOverflow>
      Dashboard here !!
    </Grid>
    // <Stack>
    //   <Grid container spacing={0}>
    //     <Grid lg="6">
    //       <Card>
    //         <Box display="flex" p={1}>
    //           <CardMedia
    //             component="img"
    //             src={cardImage}
    //             sx={{ width: '164px', height: '154px', borderRadius: '8px' }}
    //           />
    //           <Stack mt={2} ml={2}>
    //             <Label variant="soft" color="info" sx={{ width: 'max-content', mb: '16px' }}>
    //               School Details
    //             </Label>
    //             <Typography fontSize={14} fontWeight={600} pb="8px">
    //               MSP Higher Secondary School
    //             </Typography>
    //             <Typography fontSize={14} fontWeight={400} color="#637381">
    //               Up-hill, Malappuram
    //             </Typography>
    //           </Stack>
    //         </Box>
    //       </Card>
    //     </Grid>
    //     <Grid lg="6">
    //       <Card>
    //         <Box display="flex" p={1}>
    //           <CardMedia
    //             component="img"
    //             src={cardImage}
    //             sx={{ width: '164px', height: '154px', borderRadius: '8px' }}
    //           />
    //           <Stack mt={2} ml={2}>
    //             <Label variant="soft" color="info" sx={{ width: 'max-content', mb: '16px' }}>
    //               Lab Model Details
    //             </Label>
    //             <Typography fontSize={14} fontWeight={600} pb="8px">
    //               Lab Model Name
    //             </Typography>
    //             <Typography fontSize={14} fontWeight={400} color="#637381">
    //               Some description will be here as by given lol hehe hoohoo.
    //             </Typography>
    //           </Stack>
    //         </Box>
    //       </Card>
    //     </Grid>
    //   </Grid>
    //   <Grid container spacing={0} mt="40px">
    //     <Grid md="4">
    //       <Card>
    //         <Stack my={2} px="24px">
    //           <Typography fontSize={18} fontWeight={700} pb="24px">
    //             About School
    //           </Typography>
    //           <Typography
    //             fontSize={14}
    //             fontWeight={400}
    //             display="flex"
    //             alignItems="center"
    //             pb="16px"
    //           >
    //             <FmdGoodIcon fontSize="small" />
    //             Uphill, Malappuram
    //           </Typography>
    //           <Typography
    //             fontSize={14}
    //             fontWeight={400}
    //             display="flex"
    //             alignItems="center"
    //             pb="16px"
    //           >
    //             <MarkunreadIcon fontSize="small" />
    //             msphss@gmail.com
    //           </Typography>
    //           <Typography
    //             fontSize={14}
    //             fontWeight={400}
    //             display="flex"
    //             alignItems="center"
    //             pb="16px"
    //           >
    //             <PhoneIcon fontSize="small" />
    //             +91 70283 52345
    //           </Typography>
    //         </Stack>
    //       </Card>
    //     </Grid>
    //     <Grid md="4">
    //       <Card>
    //         <Box display="flex" p={1} alignItems="center" justifyContent="space-between">
    //           <Stack my={6} ml={2}>
    //             <Typography fontSize={14} fontWeight={600} pb="8px">
    //               Total Classes in school
    //             </Typography>
    //             <Typography variant="h2">12</Typography>
    //           </Stack>
    //           <CardMedia component="img" src={classImage} sx={{ width: '78px' }} />
    //         </Box>
    //       </Card>
    //     </Grid>
    //     <Grid md="4">
    //       <Card>
    //         <Box display="flex" p={1} alignItems="center" justifyContent="space-between">
    //           <Stack my={6} ml={2}>
    //             <Typography fontSize={14} fontWeight={600} pb="8px">
    //               Total Divisions in school
    //             </Typography>
    //             <Typography variant="h2">43</Typography>
    //           </Stack>
    //           <CardMedia component="img" src={divisionImage} sx={{ width: '78px' }} />
    //         </Box>
    //       </Card>
    //     </Grid>
    //   </Grid>
    // </Stack>
  );
}
