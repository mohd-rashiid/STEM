import React from 'react'
import { useTheme } from '@emotion/react';

import { Box, alpha, Typography } from '@mui/material'

import { bgGradient } from 'src/theme/css';
// import logoWhitePng from 'src/assets/logo/logo_dark.png';
import backgroundImage from 'src/assets/Dashboard/certificate.png'

function StudentCertificate() {
  const theme = useTheme();
  return (
    <Box
    sx={{
      ...bgGradient({
        color: alpha(theme.palette.grey[900], 0),
        imgUrl: backgroundImage,
      }),
      height: '100vh',
      // py: { xs: 10, md: 0 },
      // overflow: 'hidden',
      backgroundSize: 'contain',
      // position: 'relative',
      px:30,
      py:8
    }}
  >
    <Typography pt={50} fontSize={50} display='flex' justifyContent='center' color='#030303'>MUHAMMED SHIBILI M</Typography>
    <Typography pt={5} fontSize={30} display='flex' justifyContent='center' color='#030303'>in recognition of his/her participation in the</Typography>
    <Typography  fontSize={30} display='flex' justifyContent='center' color='#030303'>STEM Aptitude Test SAT0.1</Typography>
    </Box>
  )
  //   <Stack direction='row' justifyContent='center'>
  //   <CardMedia component='img' src={logoWhitePng} sx={{width:'250px'}}/>
  //   </Stack>
  //
}

export default StudentCertificate