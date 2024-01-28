import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';

import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import Image from 'src/components/image';
import Label from 'src/components/label';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function SchoolDashboardCard({ post }) {

  const smUp = useResponsive('up', 'sm');

  const {
    title,
    description,
    image,
    label
  } = post;

  return (
    <Stack component={Card} direction="row" width="50%">
      {smUp && (
        <Box
          sx={{
            width: 120,
            height: 140,
            position: 'relative',
            flexShrink: 0,
            padding: 1
          }}
        >
          <Image alt={title} src={image} sx={{ height: 1, width: "120px", borderRadius: 1.5 }} />
        </Box>
      )}
      <Stack
        sx={{
          py: 3,
          px: 4
        }}
      >
        <Stack spacing={1} flexGrow={1}>
          <Label variant="soft" sx={{ width: "fit-content" }} color="info" >{label}</Label>
          <Link color="inherit" component={RouterLink} href="#">
            <TextMaxLine variant="subtitle2" line={2}>
              {title}
            </TextMaxLine>
          </Link>
          <TextMaxLine line={1} variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </TextMaxLine>
        </Stack>
      </Stack>
    </Stack>
  );
}

SchoolDashboardCard.propTypes = {
  post: PropTypes.object,
};
