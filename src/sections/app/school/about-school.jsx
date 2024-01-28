import PropTypes from 'prop-types';

import { Grid } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';



// ----------------------------------------------------------------------

export default function AboutSchool({
  data, title

}) {

  return (
    <Stack sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card sx={{ width: '100%' }}>
        <Stack direction={{ xs: 'column', sm: 'column' }}>
          <Stack
            spacing={3}
            sx={{
              py: 2,
              px: 2,
              width: 1,
            }}
          >
            <Stack direction="column" alignItems="left" justifyContent={{ sm: 'center' }}>
              <Typography sx={{ mb: 0.5, fontSize: '14px', fontWeight: '600' }}>
                {title}
              </Typography>
            </Stack>
            <Stack>
              {data?.map((item, key) => (
                <Grid key={key} sx={{ display: 'flex', justifyContent: 'start', marginBottom: '10px' }}>
                  <Typography sx={{ fontWeight: '400', mr: 2 }}>
                    {item?.icon}
                  </Typography>
                  <Typography sx={{ color: '#637381', fontWeight: '400', fontSize: '14px' }}>
                    {item?.title}
                  </Typography>
                </Grid>
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}

AboutSchool.propTypes = {
  data: PropTypes.any,
  title: PropTypes.string,

};
