import React from 'react';
import { useSnackbar } from 'notistack';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import CopyToClipboard from 'react-copy-to-clipboard';

import { Box, Grid, Card, Stack, Button, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import LinkIcon from 'src/assets/other/link.png';
import { frontEndUrl } from 'src/server/api/http';
import StudyKit from 'src/assets/other/StudyKit.svg';
import EearningImg from 'src/assets/other/EarningImg.svg';
import PartnerImg from 'src/assets/other/PartnerRefer.svg';
import ProductEran from 'src/assets/other/productEarn.svg';
import SchoolImg from 'src/assets/other/saleitemSchool.svg';

import SaleItemListView from './saleItemListView';
import AllCourseShare from '../common/ShareLinkAllCourse/all-course-share';

export default function ShareLinkAllCourse() {
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();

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
        'Refer STEM study kits designed for hands-on learning in Robotics, IoT, and Electronics. Earn rewards for every successful purchase while supporting learners with tools to innovate.',
      buttonLabel: 'Share & Earn',
      image: StudyKit,
    },
    {
      title: 'Refer a partner',
      viewButton: 'View all',
      description:
        'Expand the STEM network by referring new partners and enjoy valuable rewards. Join the community of shaping the future of education.',
      buttonLabel: 'Share & Earn',
      image: PartnerImg,
    },
    {
      title: 'Earn with other products',
      description:
        'Promote STEM events, fests, and competitions within your network to unlock rewards for every successful sign-up and create valuable educational opportunities.',
      viewButton: 'View All',
      image: ProductEran,
    },
  ];

  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };

  const setCopyPath = (card) => {
    switch (card.title) {
      case 'Bring STEM labs to your school, register your school now.':
        return `${frontEndUrl}${paths.public.school_regstration}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
      case 'Earn with courses':
        return `${frontEndUrl}${paths.public.academy_landing}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
      // case 'Share and earn with study kits':
      //   return `${frontEndUrl}${paths.public.study_kit}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
      case 'Refer a partner':
        return `${frontEndUrl}${paths.public.partner_regstration}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
      // case 'Earn with other products':
      //   return `${frontEndUrl}${paths.public.product_earn}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
      default:
        return `${frontEndUrl}?ref_id=${partnerDetails?.findPartner?.partner_code}`;
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {/* Full-width Card */}
        <Grid item xs={12}>
          <Card
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              p: 2,
              height: '100%',
            }}
          >
            {/* Box for Image */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mr: { md: 2 },
                mb: { xs: 2, md: 0 },
              }}
            >
              <CardMedia
                component="img"
                image={cards[0].image}
                alt={cards[0].title}
                sx={{
                  width: { xs: '100%', md: 156 },
                  aspectRatio: 1 / 1,
                  borderRadius: 1,
                }}
              />
            </Box>
            {/* Box for Content */}
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="h6" gutterBottom>
                {cards[0].title}
              </Typography>
              <Typography variant="caption" sx={{ mb: 1, height: 72 }}>
                {cards[0].description}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: { xs: 'wrap', md: 'nowrap' },
                  gap: 1,
                }}
              >
                {/* Share & Earn Button */}
                <CopyToClipboard
                  text={`${frontEndUrl}${paths.public.school_regstration}?ref_id=${partnerDetails?.findPartner?.partner_code}`}
                  onCopy={handleCopy}
                >
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#FF5630',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                      padding: '8px 16px',
                      '&:hover': {
                        backgroundColor: '#FF5630',
                      },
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
                </CopyToClipboard>

                {/* View All Button */}
                <Button
                  variant="outlined"
                  sx={{
                    backgroundColor: 'white',
                    color: 'black',
                    ml: { xs: 0, md: 2 },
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
          <Grid key={index} item xs={12} sm={6} md={6}>
            <Card
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                p: 2,
                height: '100%',
              }}
            >
              <CardMedia
                component="img"
                image={card.image}
                alt={card.title}
                sx={{ width: { xs: '100%', md: 156 }, aspectRatio: 1 / 1, borderRadius: 1 }}
              />
              <Box
                sx={{
                  flex: 1,
                  ml: { md: 2 },
                  mt: { xs: 2, md: 0 },
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Typography variant="h6" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="caption" sx={{ mb: 1, height: 72 }}>
                  {card.description}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: { xs: 'wrap', md: 'nowrap' },
                    gap: 1,
                  }}
                >
                  {index !== 3 && (
                    <CopyToClipboard
                      text={setCopyPath(card)}
                      onCopy={handleCopy}
                      // Disable CopyToClipboard functionality for the second card
                      disabled={index === 1}
                    >
                      <Button
                        variant="contained"
                        disabled={index === 1} 
                        sx={{
                          backgroundColor: index === 1 ? '#FFB380' : '#FF5630', // Orange color for disabled
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 1,
                          padding: '8px 16px',
                          '&.Mui-disabled': {
                            backgroundColor: '#FFB380', 
                            color: '#fff', 
                            opacity: 1, 
                          },
                          '&:hover': {
                            backgroundColor: index === 1 ? '#FFB380' : '#FF5630', // Keep the disabled hover effect same
                          },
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
                    </CopyToClipboard>
                  )}
                  <Button
                    variant="outlined"
                    disabled={index === 1}
                    sx={{
                      backgroundColor: 'white',
                      color: 'black',
                      ml: { xs: 0, md: 2 },
                    }}
                  >
                    {card.viewButton}
                  </Button>
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack sx={{ marginTop: '1rem' }}>
        {location?.pathname === `${paths.dashboard.root}/app` ? (
          <AllCourseShare />
        ) : (
          <SaleItemListView partnerCode={partnerDetails?.findPartner?.partner_code} />
        )}
      </Stack>
    </Box>
  );
}
