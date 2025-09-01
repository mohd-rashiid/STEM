import React from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { Stack, Container, IconButton } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import EnquiryForm from 'src/sections/landingPage/segment/enquiryForm';
import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

function ContactUs() {
  const isMobile = useDevice()?.isMobile;
  const isFormVisible = useBoolean(false);

  const closeForm = () => {
    isFormVisible.onFalse();
  };
  return (
    <>
      <Stack
        sx={{
          position: 'fixed',
          top: 0,
          right: 0,
          zIndex: 9,
        }}
      >
        <Stack
          sx={{
            position: 'fixed',
            top: 20,
            right: 20,
          }}
        >
          {isFormVisible?.value ? (
            <IconButton
              onClick={closeForm}
              sx={{
                backgroundColor: 'white',
                '&:hover': {
                  backgroundColor: 'white',
                },
              }}
            >
              <CloseIcon
                sx={{
                  fontSize: 30,
                  color: 'red',
                }}
              />
            </IconButton>
          ) : (
            ''
          )}
        </Stack>
      </Stack>
      <Stack
        sx={{
          filter: isFormVisible?.value && 'opacity(0.1)',
          position: 'unset',
        }}
      >
        <Stack padding={isMobile ? 0 : 5}>
          <Container>
            <EnquiryForm isFormVisible={isFormVisible} />
          </Container>
        </Stack>
      </Stack>
    </>
  );
}

export default ContactUs;
