// eslint-disable-next-line import/no-extraneous-dependencies
import jsPDF from 'jspdf';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import { toPng } from 'html-to-image';
import React, { useRef } from 'react';
import { useTheme } from '@emotion/react';

import { Box, alpha, Stack, Button, Typography } from '@mui/material';

import { bgGradient } from 'src/theme/css';
import backgroundImage from 'src/assets/Dashboard/certificate.png';

function StudentCertificate2({ name = 'Shibili' }) {
  const theme = useTheme();
  const certificateRef = useRef(null);

  const handleDownloadImage = () => {
    toPng(certificateRef.current).then((dataUrl) => {
      const link = document.createElement('a');
      link.download = 'certificate.png';
      link.href = dataUrl;
      link.click();
    });
  };

  const handleDownloadPDF = () => {
    // eslint-disable-next-line new-cap
    const doc = new jsPDF();
    const certificateContent = document.getElementById('certificate-content');

    if (certificateContent) {
      doc.addImage(backgroundImage, 'PNG', 0, 50, 210, 150); // Add background image
      doc.setFontSize(12);
      doc.setTextColor('#030303');
      doc.text('12345678', 63, 65, { align: 'left' });
      doc.setFontSize(28);
      doc.setTextColor('#030303');
      doc.text(name, 105, 133, { align: 'center' }); // Add name
      doc.setFontSize(18);
      doc.text('in recognition of his/her participation in the', 105, 148, { align: 'center' }); // Add participation text
      doc.text('STEM Aptitude Test SAT0.1', 105, 158, { align: 'center' }); // Add test name
      doc.setFontSize(12);
      doc.setTextColor('#030303');
      doc.text('26/02/2024', 48, 191, { align: 'left' });
      doc.save('certificate.pdf');
    }
  };

  return (
    <>
      <Box
        id="certificate-content"
        ref={certificateRef}
        sx={{
          ...bgGradient({
            color: alpha(theme.palette.grey[900], 0),
            imgUrl: backgroundImage,
          }),
          height: '800px',
          width: '1000px',
          margin: 'auto',
          display: 'block',
          // py: { xs: 10, md: 0 },
          // overflow: 'hidden',
          backgroundSize: 'contain',
          // position: 'relative',
          // px:30,
          // py:8
        }}
      >
        <Typography pl={32} pt={0.7} fontSize={22}>
          12345
        </Typography>
        {/* <Typography pt={45} fontSize={50} display='flex' justifyContent='center' color='#030303'>MUHAMMED SHIBILI M</Typography>
    <Typography pt={5} fontSize={30} display='flex' justifyContent='center' color='#030303'>in recognition of his/her participation in the</Typography>
    <Typography  fontSize={30} display='flex' justifyContent='center' color='#030303'>STEM Aptitude Test SAT0.1</Typography>
    <Typography pl={20} pt={23.9} fontSize={22}>23/02/2024</Typography> */}
      </Box>
      <Stack direction="row" justifyContent="center" spacing={2}>
        <Button variant="contained" color="info" onClick={handleDownloadImage}>
          Download image
        </Button>
        <Button variant="contained" color="error" onClick={handleDownloadPDF}>
          Download pdf
        </Button>
      </Stack>
    </>
  );
  //   <Stack direction='row' justifyContent='center'>
  //   <CardMedia component='img' src={logoWhitePng} sx={{width:'250px'}}/>
  //   </Stack>
  //
}

export default StudentCertificate2;

StudentCertificate2.propTypes = {
  name: PropTypes.any,
};
