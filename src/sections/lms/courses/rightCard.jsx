import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { Box, Stack, Button, Divider, CardMedia, Typography, Link } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { TOKEN_PREFIX } from 'src/server/api/http';
import PlayCircle from 'src/assets/other/play_circle.svg';

import Label from 'src/components/label';

import PreviewModal from './PreviewModal';

export default function RightCard({
  courseDetails,
  discountPrice,
  previewContents,
  isEnrolled,
  academyContents,
  settingsDetails,
}) {
  const [openModal, setOpenModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

  const navigate = useNavigate();
  const { token } = useGetToken(TOKEN_PREFIX);

  const courseTitle = courseDetails?.title;

  const CourseEnroll = () => {
    if (isEnrolled) {
      navigate(
        academyContents?.contents?.length > 0
          ? paths.public.course_content_view(courseDetails?._id)
          : paths.public.course_view(courseTitle)
      );
    } else {
      // eslint-disable-next-line no-unused-expressions
      token
        ? navigate(paths.public.course_checkout(courseDetails?._id))
        : navigate(paths.public.quick_register(courseDetails?._id));
    }
  };

  const handleVideoClick = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setCurrentVideoUrl(null);
  };

  // Get the last element of the topicsCovered array
  // eslint-disable-next-line no-unsafe-optional-chaining
  // const lastElement = courseDetails?.topics_covered?.length - 1;
  // const lastTopicCovered = courseDetails?.topics_covered?.[lastElement];
  // const gradeTitles = courseDetails?.grades?.map((grade) => grade.title).join(',');
  const discountSettings = settingsDetails?.academy_course_discount || {};
  const isSiteWide = discountSettings.is_site_wide_discount;
  const siteWidePercentage = discountSettings.site_wide_discount_percentage || 0;

  const getDiscountedPrice = (amount) => amount - (amount * siteWidePercentage) / 100;

  const getTotalPrice = () => {
    if (isSiteWide) {
      return getDiscountedPrice(courseDetails?.price)?.toFixed(0);
    }
    return courseDetails?.offer_price && courseDetails?.offer_price !== 0
      ? courseDetails.offer_price.toFixed(0)
      : courseDetails?.price?.toFixed(0);
  };

  return (
    <Box
      sx={{
        p: 1,
        position: 'absolute',
        top: '22px',
        right: {
          lg: '100px',
          xl: '150px',
        },
        width: 350,
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        backgroundColor: 'white',
        borderRadius: '5px',
      }}
    >
      <Stack sx={{ position: 'relative' }}>
        {/* Video Player for the First Content in previewContents */}
        {previewContents?.contents && (
          <Box sx={{ width: '100%', height: '270px', position: 'relative' }}>
            <Box
              variant="contained"
              onClick={() => handleVideoClick(previewContents?.contents[0]?.video_url)}
              sx={{
                width: '100%',
                height: '100%',
                paddingTop: '56.25%',
                cursor: 'pointer',
                backgroundImage: `url(https://img.youtube.com/vi/${previewContents?.contents[0]?.video_url}/maxresdefault.jpg)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                borderRadius: 0,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0,0,0,0.3)',
                },
              }}
            >
              {/* Centered Play Button */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 1,
                }}
              >
                <CardMedia
                  component="img"
                  alt="play button"
                  src={PlayCircle}
                  sx={{
                    width: '64px',
                    height: '64px',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'scale(1.1)',
                    },
                  }}
                />
              </Box>

              {/* Bottom Text */}
              <Typography
                variant="subtitle1"
                sx={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  color: 'white',
                  fontWeight: 'bold',
                  zIndex: 1,
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                }}
              >
                Preview this course
              </Typography>
            </Box>
          </Box>
        )}

        {/* Display Course Details */}
        {courseDetails && (
          <Box mt={1.5} p={2}>
            {isEnrolled && (
              <Stack spacing={2}>
                <Button
                  variant="contained"
                  onClick={() => {
                    if (token) {
                      CourseEnroll();
                    } else {
                      navigate(paths.public.quick_register(courseDetails?._id));
                    }
                  }}
                  sx={{
                    mb: 2,
                    backgroundColor: '#1A447B',
                    color: 'white',
                    borderRadius: '5px',
                    textTransform: 'none',
                    padding: '10px 18px',
                    width: '100%',
                    fontWeight: 'bold',
                    '&:hover': {
                      backgroundColor: '#1A3360',
                    },
                  }}
                >
                  Go to course
                </Button>
              </Stack>
            )}
            <Stack spacing={2}>
              {/* Duration */}
              <Stack direction="row" justifyContent="space-between">
                <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
                  Duration
                </Typography>
                <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                  {courseDetails?.duration}
                </Typography>
              </Stack>
              {/* Topics Covered */}
              <Stack
                direction="row"
                justifyContent="space-between"
                spacing={2}
                alignItems="flex-start"
              >
                <Typography
                  sx={{ fontSize: '14px', color: '#212B36', whiteSpace: 'nowrap' }}
                  fontWeight={500}
                >
                  Topics Covered
                </Typography>

                <Box
                  sx={{
                    flex: 1,
                    textAlign: 'right',
                    wordBreak: 'break-word',
                    whiteSpace: 'normal',
                  }}
                >
                  <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                    {courseDetails?.topics_covered?.map(
                      (topic, index, arr) => `${topic}${index !== arr.length - 1 ? ', ' : ''}`
                    )}
                  </Typography>
                </Box>
              </Stack>
              {/* Grade */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
                spacing={3}
              >
                <Typography
                  sx={{ fontSize: '14px', color: '#212B36', whiteSpace: 'nowrap' }}
                  fontWeight={500}
                >
                  Grades
                </Typography>

                <Box
                  sx={{
                    flex: 1,
                    textAlign: 'right', // start from the left
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    whiteSpace: 'normal',
                  }}
                >
                  <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={400}>
                    {courseDetails?.grades?.map(
                      (grade, index, arr) => `${grade.title}${index < arr.length - 1 ? ', ' : ''}`
                    )}
                  </Typography>
                </Box>
              </Stack>
              {/* Language */}
              <Stack direction="row" justifyContent="space-between">
                <Typography sx={{ fontSize: '14px' }} fontWeight={500}>
                  Language
                </Typography>
                <Typography variant="body2" sx={{ color: '#637381' }} fontWeight={500}>
                  {courseDetails?.video_language
                    ? courseDetails.video_language
                        .toLowerCase()
                        .replace(/\b\w/g, (char) => char.toUpperCase())
                    : ''}
                </Typography>
              </Stack>
              {/* {courseDetails?.is_kit_required && (
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
                    Require kit
                  </Typography>
                  <Label
                    variant="soft"
                    sx={{
                      backgroundColor: '#FFF6D5',
                      color: '#1A447B',
                      border: '1px solid #E5C5A1',
                      p: 1,
                    }}
                  >
                    Yes click here
                  </Label>
                </Stack>
              )} */}
              {courseDetails?.is_kit_required && (
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontSize: '14px', color: '#212B36' }} fontWeight={500}>
                    Kit
                  </Typography>
                  <Link
                    href={paths.public.other_product_view(courseDetails?.other_product?.title)}
                    style={{ textDecoration: 'none' }}
                  >
                    <Label
                      variant="soft"
                      sx={{
                        backgroundColor: '#FFF6D5',
                        color: '#1A447B',
                        border: '1px solid #E5C5A1',
                        p: 1,
                        cursor: 'pointer',
                      }}
                    >
                      Yes click here
                    </Label>
                  </Link>
                  {/* <Stack>
                                <Link
                                  href={paths.public.other_product_view(courseDetails?.other_product?._id)}
                                  style={{ textDecoration: 'none' }}
                                >
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      // backgroundColor: '#FFF6D5',
                                      color: '#637381', // border: '1px solid #E5C5A1',
                                      // p: 1,
                                    }}
                                  >
                                    {' '}
                                    Yes click here
                                  </Typography>
                                </Link>
                              </Stack> */}
                </Stack>
              )}
            </Stack>

            <Stack spacing={2}>
              <Box
                sx={{
                  backgroundColor: '#FAFAFA',
                  borderRadius: '8px',
                  padding: '16px',
                  mt: 2,
                }}
              >
                <Typography fontWeight={400} sx={{ mb: 1 }}>
                  Projects
                </Typography>

                {courseDetails?.projects?.map((project, index) => (
                  <Typography key={index} sx={{ color: '#616161', fontSize: '14px' }}>
                    • {project}
                  </Typography>
                ))}
              </Box>
            </Stack>
            {!isEnrolled && (
              <Button
                variant="contained"
                // href={`${token ? paths.public.course_checkout(courseDetails?._id) : `${paths.public.quick_register}?param=${courseDetails?._id}`}`}
                onClick={() => {
                  if (token) {
                    CourseEnroll();
                  } else {
                    navigate(paths.public.quick_register(courseDetails?._id));
                  }
                }}
                sx={{
                  mt: 1,
                  backgroundColor: '#1B3A61',
                  color: 'white',
                  borderRadius: '5px',
                  textTransform: 'none',
                  padding: '10px 18px',
                  width: '100%',
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: '#1A3360',
                  },
                }}
              >
                Enroll now
              </Button>
            )}

            {!isEnrolled && (
              <Stack spacing={2}>
                <Box
                  sx={{
                    borderRadius: '8px',
                    padding: '12px',
                    mt: 2,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      {courseDetails?.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                      ₹{courseDetails?.price}
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      Marker Kit
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, color: 'black' }} fontWeight={500}>
                      ₹0
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2, color: '#637381' }} fontWeight={600}>
                      {isSiteWide ? settingsDetails?.discount_text : 'Discount'}
                    </Typography>
                    {discountPrice && (
                      <Typography
                        variant="body2"
                        sx={{ mt: 2, fontWeight: 400, color: '#157A3A' }}
                        fontWeight={500}
                      >
                        - {discountPrice.toFixed(2)}
                      </Typography>
                    )}
                  </Stack>

                  <Divider sx={{ mt: 2, mb: 1, backgroundColor: '#E0E0E0' }} />

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ mt: 2 }} fontWeight={600}>
                      Total
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2 }} fontWeight={600}>
                      ₹{getTotalPrice()}
                    </Typography>
                  </Stack>
                </Box>

                <Stack spacing={2}>
                  <Box
                    sx={{
                      backgroundColor: '#FAFAFA',
                      borderRadius: '6px',
                      padding: '10px',
                      mt: 2,
                    }}
                  >
                    <Stack>
                      <Typography variant="body2" fontWeight={500}>
                        Doubt clearance/Support Class
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1.5, color: 'gray' }} fontWeight={500}>
                        Get instant, personalized doubt clearing and in-depth topic insights by
                        directly interacting with our trainer. sessions, then affordable paid
                        classes for further inquiry.
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </Stack>
            )}
          </Box>
        )}
      </Stack>

      {/* Video Modal */}
      {previewContents?.contents?.length > 0 && (
        <PreviewModal
          title={courseDetails?.title}
          open={openModal}
          videoUrl={currentVideoUrl}
          handleVideoClick={handleVideoClick}
          onClose={handleCloseModal}
          previewContents={previewContents}
        />
      )}
    </Box>
  );
}

RightCard.propTypes = {
  courseDetails: PropTypes.any,
  discountPrice: PropTypes.any,
  previewContents: PropTypes.any,
  isEnrolled: PropTypes.any,
  academyContents: PropTypes.any,
  settingsDetails: PropTypes.any,
};
