// Import the user icon

// eslint-disable-next-line import/no-duplicates
import { useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import { Stack, Container } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import Avatar from 'src/assets/Images/img.png';
import coverUrl from 'src/assets/Images/Image.svg';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import Profile from './Profile';
import ProfileCover from './ProfileCover';

// ----------------------------------------------------------------------

export default function MemberViewPage() {
  const member = useSelector((state) => state.auth.user);
  const isMobile = useResponsive('sm', 'xs');

  return (
    <>
      <MetaHelmet title="Member view" />

      <Container>
        <Stack width={isMobile ? '100%' : '40%'}>
          <Card
            sx={{
              mb: 3,
              height: 190,
              borderRadius: '15px 15px 0 0px',
            }}
          >
            <ProfileCover
              phone={member?.phone}
              code={member?.country_code}
              name={member?.name}
              avatarUrl={Avatar}
              coverUrl={coverUrl}
              designation={member?.designation}
              email={member?.email}
            />
          </Card>

          <Profile member={member} />
        </Stack>
      </Container>
    </>
  );
}

MemberViewPage.propTypes = {};
