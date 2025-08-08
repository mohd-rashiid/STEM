import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import { Box, Stack, Typography, CardContent, useMediaQuery } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { colors } from 'src/theme/colors';
import Icon from 'src/assets/other/radioIcon.png';
import liveClassBg from 'src/assets/other/liveClassbg.png';

import Image from 'src/components/image';
import { varFade, MotionContainer } from 'src/components/animate';

export default function AcademyHero() {
  const mobile = useResponsive('down', 'md');
  const isBelow425 = useMediaQuery('(max-width:370px)');

  return (
    <Box
      sx={{
        height: { md: 500 },
        overflow: 'hidden',
        position: 'relative',
        pt: mobile ? 0 : 3,
      }}
    >
      <Box sx={{ height: '100%' }} component={MotionContainer}>
        <Box
          sx={{
            display: 'flex',
            direction: 'row',
            justifyContent: 'center',
            height: '100%',
            flexDirection: mobile ? 'column' : 'row',
          }}
        >
          {/* Left Side: Hero Text and Animation */}
          <Box
            py={mobile ? 7 : 5}
            px={mobile ? 3 : 6}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              textAlign: mobile ? 'center' : 'left',
            }}
          >
            <Box
              className="hero-text"
              sx={{
                width: '100%',
                maxWidth: mobile ? '100%' : '80%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: mobile ? 'center' : 'flex-start',
              }}
            >
              {/* Tagline */}
              <m.div variants={varFade().inRight}>
                <Typography
                  variant="h3"
                  sx={{
                    color: '#FF5A3C', // Reddish-orange from logo
                    fontWeight: 'bold',
                    mb: 1,
                    ml: mobile ? 0 : 7.5,
                  }}
                >
                  TINKER. CODER. MAKER.
                </Typography>
              </m.div>

              {/* Main Heading */}
              <Stack
                spacing={mobile ? 0.5 : 1.5}
                display="inline-flex"
                direction="row"
                sx={{
                  color: colors.stem_blue,
                  lineHeight: mobile ? '26px' : 1.3,
                }}
                flexWrap="wrap"
                justifyContent={mobile ? 'center' : 'flex-start'}
              >
                <TextAnimate typography="h3" text="The" />
                <TextAnimate typography="h3" text="Ultimate" />
                <TextAnimate typography="h3" text="STEM" />
                <TextAnimate typography="h3" text="Learning " />
                <TextAnimate typography="h3" text="Hub" />
              </Stack>
              {/* <Stack
                spacing={1.5}
                display="inline-flex"
                direction="row"
                sx={{ color: colors.stem_blue }}
                justifyContent={mobile ? 'center' : 'flex-start'}
              >
                
              </Stack> */}
              {/* <Stack
                spacing={1.5}
                display="inline-flex"
                direction="row"
                flexWrap="wrap"
                justifyContent={mobile ? 'center' : 'flex-start'}
              >
                <m.div variants={varFade().inRight}>
                  <Typography
                    variant={mobile ? 'h4' : 'h3'}
                    sx={{
                      color: colors.stem_orange,
                      fontWeight: 'fontWeightSemiBold',
                    }}
                  >
                    Coding,
                  </Typography>
                </m.div>
                <m.div variants={varFade().inRight}>
                  <Typography
                    variant={mobile ? 'h4' : 'h3'}
                    sx={{
                      color: colors.stem_orange,
                      fontWeight: 'fontWeightSemiBold',
                    }}
                  >
                    Robotics,
                  </Typography>
                </m.div>
                <m.div variants={varFade().inRight}>
                  <Typography
                    lineHeight={isBelow425 && '10px'} // Set consistent line height
                    variant={mobile ? 'h4' : 'h3'}
                    sx={{
                      color: colors.stem_orange,
                      fontWeight: 'fontWeightSemiBold',
                    }}
                  >
                    AI, IoT & more
                  </Typography>
                </m.div>
              </Stack> */}

              {/* Updated Paragraph */}
              <m.div variants={varFade().inRight}>
                <Box
                  sx={{
                    width: '100%',
                    mt: 3,
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#989898',
                      fontWeight: 600,
                      lineHeight: '1.8',
                      textAlign: 'justify',
                    }}
                  >
                    Explore the future with hands-on learning in Tinkering, AI, Robotics, IoT, and
                    Coding — built for school students, college learners, graduates, working
                    professionals, educators, and lifelong learners ready to innovate, upskill, and
                    lead in tomorrow’s tech-driven world.
                  </Typography>
                </Box>
              </m.div>
            </Box>
          </Box>

          {/* Right Side: Image and Live Class Card */}
          {!mobile && (
            <Box
              sx={{
                width: '220px',
                height: '95%',
                position: 'relative',
                flexShrink: 0,
                backgroundImage: `url(${liveClassBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <CardContent
                sx={{
                  textAlign: 'center',
                  padding: '16px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  spacing={1}
                  sx={{ display: 'flex' }}
                >
                  <Image
                    alt="exclusive badge"
                    src={Icon}
                    sx={{
                      width: '13px',
                      mb: 1.5,
                    }}
                  />
                  <Typography variant="h6" sx={{ color: 'white' }}>
                    Live class
                  </Typography>
                </Stack>

                <Box
                  sx={{
                    width: '100%',
                    height: '2px',
                    backgroundColor: '#1F5294',
                    marginTop: 1,
                    marginBottom: 2,
                  }}
                />

                <Box
                  sx={{
                    color: 'white',
                    fontSize: '16px',
                    textAlign: 'center',
                    alignItems: 'center',
                    flexGrow: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Typography variant="body2" sx={{ lineHeight: 1.5, mb: 4 }}>
                    No Classes Currently Scheduled. Stay Tuned for Updates
                  </Typography>
                </Box>
              </CardContent>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

function TextAnimate({ text, typography, variants, sx, ...other }) {
  return (
    <Box
      component={m.div}
      sx={{
        typography: typography || 'h1',
        overflow: 'hidden',
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      {text.split('').map((letter, index) => (
        <m.span key={index} variants={variants || varFade().inUp}>
          {letter}
        </m.span>
      ))}
    </Box>
  );
}

TextAnimate.propTypes = {
  sx: PropTypes.object,
  text: PropTypes.string,
  typography: PropTypes.string,
  variants: PropTypes.object,
};
