import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { paths } from 'src/routes/routes/paths';
import { Link } from 'react-router-dom';
import cover from 'src/assets/Dashboard/cover.png';

import Image from 'src/components/image';
import { varFade, MotionContainer } from 'src/components/animate';
import Carousel, { useCarousel, CarouselDots, CarouselArrows } from 'src/components/carousel';
import { Button, Grid } from '@mui/material';
// ----------------------------------------------------------------------

export default function AppFeatured({ ...other }) {
  const theme = useTheme();
  const renderImg = (
    <Image
      alt="ff"
      src={cover}
      overlay={`linear-gradient(to bottom, ${alpha(theme.palette.grey[900], 0)} 0%, ${
        theme.palette.grey[900]
      } 75%)`}
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );

  return (
    <Card sx={{ width: '100%' }}>
      {/* <MotionContainer action sx={{ position: 'relative' }}> */}
      <Grid sx={{ position: 'relative' }}>
        <Grid
          spacing={1}
          sx={{
            backgroundColor: 'transparent',
            position: 'absolute',
            top: '7rem',
            left: 0,
            // width: '100%',
            width: '310px',
            // height: '100%',
            zIndex: 9,
            textAlign: 'left',
            color: 'white',
            p: 3,
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'white', fontSize: '20px', fontWeight: '700', marginBottom: '2rem' }}
          >
            Earn with Courses!
          </Typography>

          <Typography Wrap sx={{ fontSize: '14px', fontWeight: '400', lineHeight: '22px' }}>
            Earn by sharing all our courses with a single click ! Share to start earning now.
          </Typography>

          <Button
            component={Link}
            to={`${paths.auth.school_registration}`}
            variant="contained"
            color="primary"
            sx={{
              fontSize: '13px',
              width: '143px',
              color: 'white',
              marginY: '1rem',
              '&:hover': {
                boxShadow: 'none',
              },
            }}
          >
            Share All Courses
          </Button>
          {/* </m.div> */}
        </Grid>

        {renderImg}
      </Grid>
      {/* </MotionContainer> */}
    </Card>
  );
}
