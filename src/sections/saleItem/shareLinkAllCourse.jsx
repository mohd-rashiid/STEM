import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

import { Box, Grid, Card, Stack, Button, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import LinkIcon from 'src/assets/other/link.png';
import StudyKit from 'src/assets/other/StudyKit.svg';
import EearningImg from 'src/assets/other/EarningImg.svg';
import PartnerImg from 'src/assets/other/PartnerRefer.svg';
import ProductEran from 'src/assets/other/productEarn.svg';
import SchoolImg from 'src/assets/other/saleitemSchool.svg';

import SaleItemListView from './saleItemListView';
import AllCourseShare from '../common/ShareLinkAllCourse/all-course-share';

export default function ShareLinkAllCourse() {
  const location = useLocation();

  const { partnerDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.courses,
    partnerDetails: state.partner.profile,
  }));

  const cards = [
    {
      title: 'Bring STEM labs to your school, register your school now.',
      viewButton: 'View all',
      description:
        'Register a school directly to share your unique link to earn rewards with every school that signs up through you. Discover cutting-edge technology firsthand in our advanced STEM labs.',
      buttonLabel: 'Share & Earn',
      image: SchoolImg,
    },
    {
      title: 'Earn with courses',
      viewButton: 'View all',
      description:
        'Start earning effortlessly by sharing all our courses with your school. Share your unique link and enjoy rewards.',
      buttonLabel: 'Share & Earn',
      image: EearningImg,
    },
    {
      title: 'Share and earn with study kits',
      viewButton: 'View all',
      description:
        'Purchase study kits tailored for your educational needs. STEM offers a wide range of essential materials to support your learning.',
      buttonLabel: 'Share & Earn',
      image: StudyKit,
    },
    {
      title: 'Refer a partner',
      viewButton: 'View all',
      description:
        'Refer a partner to join the STEM program, help expand your network and enable rewards along the way!',
      buttonLabel: 'Share & Earn',
      image: PartnerImg,
    },
    {
      title: 'Earn with other products',
      description:
        'Share forms for events or kits with your schools. These offer rewards with every referral! Start sharing and earn rewards.',
      buttonLabel: 'View All',
      image: ProductEran,
    },
  ];

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {/* Full-width Card */}
        <Grid item xs={12}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
            <Box
              sx={{
                flex: '0 0 auto',
                width: 150,
                height: 150,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <CardMedia
                component="img"
                image={cards[0].image}
                alt="STEM Labs"
                sx={{ width: '100%', height: '100%', borderRadius: 1 }}
              />
            </Box>
            <Box sx={{ flex: 1, p: 2 }}>
              <Typography variant="h6" gutterBottom>
                {cards[0].title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {cards[0].description}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {/* Share & Earn Button */}
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: '#FF5630',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    padding: '8px 16px',
                  }}
                >
                  <CardMedia
                    component="img"
                    src={LinkIcon}
                    alt="icon"
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                    }}
                  />
                  {cards[0].buttonLabel}
                </Button>

                {/* View All Button */}
                <Button
                  variant="outlined"
                  sx={{
                    backgroundColor: 'white',
                    color: 'black',
                    ml: 2,
                  }}
                >
                  {cards[0].viewButton}
                </Button>
              </Box>
            </Box>
          </Card>
        </Grid>

        {/* Other Cards */}
        {cards.slice(1).map((card, index) => (
          <Grid key={index} item xs={12} md={6}>
            <Card sx={{ display: 'flex', height: '100%' }}>
              <Box
                sx={{
                  flex: '0 0 auto',
                  width: 150,
                  height: 150,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  m: 2,
                }}
              >
                <CardMedia
                  component="img"
                  image={card.image}
                  alt={card.title}
                  sx={{ width: '100%', height: '100%', borderRadius: 1 }}
                />
              </Box>
              <Box
                sx={{
                  flex: 1,
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {card.description}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {/* Share & Earn Button */}
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#FF5630',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                      padding: '8px 16px',
                    }}
                  >
                    <CardMedia
                      component="img"
                      src={LinkIcon}
                      alt="icon"
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                      }}
                     
                    />

                    {card.buttonLabel}
                  </Button>

                  {/* View All Button */}
                  {index < cards.length - 2 && (
                    <Button
                      variant="outlined"
                      sx={{
                        backgroundColor: 'white',
                        color: 'black',
                        ml: 2,
                      }}
                      disabled={index === 1}
                    >
                      {card.viewButton}
                    </Button>
                  )}
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack lg={12} sx={{ marginTop: '1rem' }}>
        {location?.pathname === `${paths.dashboard.root}/app` ? (
          <AllCourseShare />
        ) : (
          <SaleItemListView partnerCode={partnerDetails?.findPartner?.partner_code} />
        )}
      </Stack>
    </Box>
  );
}
