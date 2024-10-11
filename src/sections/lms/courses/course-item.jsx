/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';

import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import ListItemText from '@mui/material/ListItemText';
import { Box, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

import exclusiveimage from 'src/assets/other/Exclusive_badge.png';

import Image from 'src/components/image';
import Label from 'src/components/label';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function CourseItem({ course }) {
  const { title, description, images, _id, offer_price, price, grades, is_exclusive } = course;

  const discountPercentage =
    price && offer_price ? Math.round(((price - offer_price) / price) * 100) : null;

  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2, position: 'relative' }}>
      <Stack sx={{ p: 0, pb: 2 }}>
        <Link component={RouterLink} href={paths.public.course_view(_id)} color="inherit">
          <Box
            sx={{
              width: '100%',
              height: 200,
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
              <Image
                alt="exclusive badge"
                src={exclusiveimage}
                sx={{
                  position: 'absolute',
                  top: 170,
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

        <ListItemText
          sx={{ p: 2 }}
          primary={title}
          secondary={
            <TextMaxLine variant="body2" line={2}>
              {description}
            </TextMaxLine>
          }
          primaryTypographyProps={{
            typography: 'subtitle1',
          }}
          secondaryTypographyProps={{
            mt: 1,
            component: 'span',
            typography: 'caption',
            color: 'text.disabled',
          }}
        />

        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            {price && (
              <Typography
                variant="body2"
                sx={{
                  color: offer_price ? 'text.disabled' : 'black',
                  textDecoration: offer_price ? 'line-through' : 'none',
                  fontWeight: offer_price ? 'normal' : 'bold',
                }}
              >
                ₹{price}
              </Typography>
            )}

            {offer_price && (
              <Typography variant="body2" sx={{ color: 'black', fontWeight: 'bold' }}>
                ₹{offer_price}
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
                }}
              >
                {discountPercentage}% off
              </Label>      
            ) : null
          ) : (
            <Label
              variant="soft"
              color="success"
              sx={{
                px: 1,
                borderRadius: 1,
              }}
            >
              Free
            </Label>
          )}
        </Stack>
      </Stack>
    </Card>
  );
}

CourseItem.propTypes = {
  course: PropTypes.object,
};
