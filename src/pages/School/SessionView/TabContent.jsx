import PropType from 'prop-types';
import YouTube from 'react-youtube';

import { Box, Stack, Container } from '@mui/material';

// import Youtube from 'src/sections/common/youtube';

export default function TabContent({ activeTab }) {
  const pdfUrl = 'https://assets.cureus.com/uploads/review_article/pdf/116306/20230623-27276-dshocd.pdf';



  return (
    <Container maxWidth="xl">
      <Stack container mt="30px" >
        {activeTab === 'video' && <YouTube />}
        {activeTab === 'document' && (
          <div className='my-pdf-reader'>
            <Box display="flex" justifyContent="center" >
              <iframe
                src={`https://docs.google.com/viewer?url=${pdfUrl}&embedded=true`}
                width="1200"
                height="580"
                title="pdf-viewer"
                className='my-pdf-reader-iframe'
                id='my-pdf-reader-iframe'
                frameBorder="0"
                style={{ background: 'transparent', backgroundColor: "#ffff" }}
              />
            </Box>
          </div>
        )}
      </Stack>
    </Container>
  );
}

TabContent.propTypes = {
  activeTab: PropType.any,
};
