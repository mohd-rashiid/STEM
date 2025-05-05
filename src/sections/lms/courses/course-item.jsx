/* eslint-disable no-nested-ternary */
import { useState } from 'react';
import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import { Box, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

import exclusiveimage from 'src/assets/other/imageExclusive.svg';

import Image from 'src/components/image';
import Label from 'src/components/label';

export default function CourseItem({ course, settingsDetails }) {
  const { title, images, offer_price, price, grades, is_exclusive, course_type } = course;

  const [isHovered, setIsHovered] = useState(false);

  const discountSettings = settingsDetails?.settings?.academy_course_discount || {};
  const isSiteWide = discountSettings.is_site_wide_discount;
  const siteWidePercentage = discountSettings.site_wide_discount_percentage || 0;

  const discountPercentage =
    price && offer_price !== 0 ? Math.round(((price - offer_price) / price) * 100) : null;

  const getDiscountedPrice = (amount) => amount - (amount * siteWidePercentage) / 100;

  return (
    <Card
      sx={{
        borderRadius: 2,
        boxShadow: 2,
        pb: 2,
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Link
        component={RouterLink}
        href={paths.public.course_view(title?.replace(/\s+/g, '-'))}
        color="inherit"
        style={{ textDecoration: 'unset' }}
      >
        <Stack sx={{ p: 0, flexGrow: 1 }}>
          <Box
            sx={{
              width: '100%',
              height: 170,
              position: 'relative',
              flexShrink: 0,
              overflow: 'hidden',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Image
              alt="course"
              src={
                isHovered && images?.length > 1
                  ? images?.[1]?.url
                  : images?.[0]?.url || '/assets/images/lms/academy_bg.png'
              }
              sx={{
                height: 1,
                borderRadius: 0,
                width: 1,
                objectFit: 'cover',
                transition: 'opacity 0.9s ease-in-out',
                opacity: isHovered && images?.length > 1 ? 1 : 0.9,
              }}
            />
          </Box>

          {is_exclusive && (
            <Image
              alt="exclusive badge"
              src={exclusiveimage}
              sx={{
                position: 'absolute',
                top: 145,
                right: 16,
                width: 50,
                height: 'auto',
              }}
            />
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
            <Box sx={{ mt: 2, ml: 2, minHeight: 32, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {grades && grades.length > 0 && (
                <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
                  {grades.map((grade, index) => (
                    <Box key={index} sx={{ minWidth: 50 }}>
                      <Label
                        variant="soft"
                        sx={{
                          backgroundColor: '#FFF6E5',
                          borderRadius: 2,
                          fontWeight: 'normal',
                          fontSize: 12,
                          padding: '2px 6px',
                        }}
                      >
                        {grade.title}
                      </Label>
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>

            <Box sx={{ px: 2, mb: 1, mt: 1, flexGrow: 1 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 'bold',
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                  minHeight: '3em',
                  color: '#1A447B',
                }}
              >
                {title}
              </Typography>
            </Box>
          </Box>
        </Stack>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ px: 2, mb: 1 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            {price && (
              <>
                {course_type === 'FREE' ? (
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        // color: 'text.disabled',
                        // textDecoration: 'line-through',
                        fontWeight: 'bold',
                      }}
                    >
                      ₹{price}
                    </Typography>
                    {/* <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      ₹0
                    </Typography> */}
                  </>
                ) : isSiteWide ? (
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.disabled',
                        textDecoration: 'line-through',
                        fontWeight: 'normal',
                      }}
                    >
                      ₹{price}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      ₹{getDiscountedPrice(price).toFixed(0)}
                    </Typography>
                  </>
                ) : offer_price !== price && offer_price !== 0 ? (
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.disabled',
                        textDecoration: 'line-through',
                        fontWeight: 'normal',
                      }}
                    >
                      ₹{price}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      ₹{offer_price.toFixed(0)}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    ₹{price}
                  </Typography>
                )}
              </>
            )}
          </Stack>

          {course_type === 'FREE' ? (
            <Label
              variant="soft"
              sx={{
                backgroundColor: '#00A76F',
                color: 'white',
                px: 1,
                fontWeight: 200,
                borderRadius: 1,
              }}
            >
              FREE
            </Label>
          ) : isSiteWide && siteWidePercentage > 0 ? (
            <Label
              variant="soft"
              sx={{
                px: 1,
                borderRadius: 1,
                backgroundColor: '#D7FAF2',
                color: '#00895D',
              }}
            >
              {siteWidePercentage}% off
            </Label>
          ) : discountPercentage !== null && offer_price !== 0 && offer_price !== price ? (
            <Label
              variant="soft"
              sx={{
                px: 1,
                borderRadius: 1,
                backgroundColor: '#D7FAF2',
                color: '#00895D',
              }}
            >
              {discountPercentage}% off
            </Label>
          ) : null}
        </Stack>
      </Link>
    </Card>
  );
}

CourseItem.propTypes = {
  course: PropTypes.object,
  settingsDetails: PropTypes.object,
};
