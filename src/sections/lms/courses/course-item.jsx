/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import { Box, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

import exclusiveimage from 'src/assets/other/Exclusive_badge.png';

import Image from 'src/components/image';
import Label from 'src/components/label';
// import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function CourseItem({ course }) {
  const { title, images, _id, offer_price, price, grades, is_exclusive } = course;

  const discountPercentage =
    price && offer_price ? Math.round(((price - offer_price) / price) * 100) : null;

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2, position: 'relative' }}>
      <Stack sx={{ p: 0 }}>
        <Link component={RouterLink} href={paths.public.course_view(_id)} color="inherit">
          <Box
            sx={{
              width: '100%',
              height: 170,
              position: 'relative',
              flexShrink: 0,
            }}
          >
            <Image
              alt="course"
              src={images?.[0]?.url || '/assets/images/lms/academy_bg.png'}
              sx={{ height: 1, borderRadius: 0, width: 1, objectFit: 'cover' }}
            />

            {is_exclusive && (
              // <CardMedia
              // component='img'
              //   alt="exclusive badge"
              //   src={exclusiveimage}
              //   sx={{
              //     width: '50px', // Adjust size as needed
              //     height: 'auto',
              //   }}
              // />
              <Image
                alt="exclusive badge"
                src={exclusiveimage}
                sx={{
                  position: 'absolute',
                  top: 145,
                  right: 16,
                  color: 'white',
                }}
              />
            )}
          </Box>
        </Link>

        <Stack direction="row" spacing={1} sx={{ mt: 2, ml: 2 }}>
          {grades?.map((grade, index) => (
            <Label key={index} variant="soft" sx={{ backgroundColor: '#F1ECCB' }}>
              {grade.title}
            </Label>
          ))}
        </Stack>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: 120,
            pb: 2,
          }}
        >
          <Box sx={{ p: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 'bold',
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2,
                overflow: 'hidden',
              }}
            >
              {title}
            </Typography>
          </Box>

          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              {price && (
                <Typography
                  variant="body2"
                  sx={{
                    color: offer_price ? 'text.disabled' : 'white',
                    textDecoration: offer_price ? 'line-through' : 'none',
                    fontWeight: offer_price ? 'normal' : 'bold',
                  }}
                >
                  ₹{price}
                </Typography>
              )}

              {offer_price && (
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  ₹{offer_price.toFixed(0)}
                </Typography>
              )}
            </Stack>

            {discountPercentage !== null ? (
              offer_price ? (
                <Label
                  variant="soft"
                  color="success"
                  sx={{
                    px: 1,
                    borderRadius: 1,
                    backgroundColor: '#00A76F',
                    color: 'white',
                  }}
                >
                  {discountPercentage}% off
                </Label>
              ) : null
            ) : (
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
            )}
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
}

CourseItem.propTypes = {
  course: PropTypes.object,
};
