import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';

import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function LabModelItemHorizontal({ post }) {

  const smUp = useResponsive('up', 'sm');

  const {
    title,
    description,
    image
  } = post;

  return (
    <Stack component={Card} direction="row">
      {smUp && (
        <Box
          sx={{
            width: 120,
            height: 130,
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Image alt={title} src={image} sx={{ height: 1, borderRadius: 0 }} />
        </Box>
      )}
      <Stack
        sx={{
          p: (theme) => theme.spacing(2, 2, 2, 2),
        }}
      >
        <Stack spacing={1} flexGrow={1}>
          <Link color="inherit" component={RouterLink} href="#">
            <TextMaxLine variant="subtitle2" line={2}>
              {title}
            </TextMaxLine>
          </Link>
          <TextMaxLine line={3} variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </TextMaxLine>
        </Stack>
      </Stack>
    </Stack>
  );
}

LabModelItemHorizontal.propTypes = {
  post: PropTypes.object,
};
