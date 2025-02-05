import { Link } from 'react-router-dom';

import { Box, Stack, Button, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import draftImage from 'src/assets/other/draft.png';

export default function DraftProductPage() {
  return (
    <Stack height="58vh" direction="column" justifyContent="center" alignItems="center">
      <CardMedia component="img" src={draftImage} alt="" sx={{ width: 500 }} />
      <Box sx={{ backgroundColor: '#FF8148', height: 6, width: 40, borderRadius: '50px' }} my={5} />
      <Link to={paths.public.home}>
        <Button
          size="small"
          sx={{
            mb: 5,
            px: 2,
            py: 2.3,
            backgroundColor: '#FF5630',
            color: 'white',
            ':hover': { backgroundColor: '#FF5630', color: 'white' },
          }}
        >
          Take me home
        </Button>
      </Link>
      <Link to="/contactUs">
        <Typography
          variant="body2"
          color="#BBBBBB"
          sx={{ textDecoration: 'underline', cursor: 'pointer' }}
        >
          Contact us
        </Typography>
      </Link>
    </Stack>
  );
}
