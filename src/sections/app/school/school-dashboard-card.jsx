import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Tooltip } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import VerifiedIcon from '@mui/icons-material/Verified';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';

import { useResponsive } from 'src/hooks/use-responsive';

import labModelImage from 'src/assets/labModel/labmodel.png';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function SchoolDashboardCard({ post }) {
  const smUp = useResponsive('up', 'sm');

  return (
    <Stack component={Card} direction="row" width="100%">
      {smUp && (
        <Box
          sx={{
            width: 120,
            height: 175,
            position: 'relative',
            flexShrink: 0,
            padding: 1,
          }}
        >
          <Image
            alt={post?.name}
            src={labModelImage}
            sx={{ height: 1, width: '160px', borderRadius: 1.5 }}
          />
        </Box>
      )}
      <Stack
        sx={{
          py: 3,
          px: smUp ? 8 : 2,
        }}
      >
        <Stack spacing={1} flexGrow={1}>
          <TextMaxLine
            variant="subtitle2"
            line={2}
            color="#00A76F"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <SchoolIcon fontSize="small" sx={{ mr: 1 }} />
            School Details
          </TextMaxLine>
          {/* <Link color="inherit" component={RouterLink} href="#"> */}
          <TextMaxLine
            variant="subtitle2"
            line={2}
            pl="4px"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            {post?.school?.name?.toUpperCase()}
            {post?.school?.is_subscribed && (
               <Tooltip title="subscribed">
              <VerifiedIcon fontSize="small" sx={{ color: '#1877F2', ml: 1 }} />
              </Tooltip>
            )}
            {!post?.school?.is_subscribed && (
                <Tooltip title="Not Subscribed">
              <InfoOutlinedIcon fontSize="small" sx={{ color: '#B76E00', ml: 1 }} />
              </Tooltip>
            )}
          </TextMaxLine>
          {/* </Link> */}
          <TextMaxLine
            line={1}
            variant="caption"
            pt={2}
            sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center' }}
          >
            <ScienceOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
            Lab Model
          </TextMaxLine>
          <TextMaxLine line={1} variant="subtitle2">
            {post?.school?.lab_model?.title}
          </TextMaxLine>
        </Stack>
      </Stack>
    </Stack>
  );
}

SchoolDashboardCard.propTypes = {
  post: PropTypes.object,
};
