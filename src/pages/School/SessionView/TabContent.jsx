import PropType from 'prop-types';
import { useSelector } from 'react-redux';

import { Box, Stack, Container } from '@mui/material';

import Youtube from 'src/sections/common/youtube';

// import Youtube from 'src/sections/common/youtube';

export default function TabContent({ activeTab }) {
  const { contentDetails } = useSelector((state) => ({
    contentDetails: state.content.contentDetails,
  }));

  const pdfUrl =
    contentDetails?.pdf_url?.length > 0 ? contentDetails?.pdf_url[0]?.url : contentDetails?.pdf_url;
  const trainingPdfUrl =
    contentDetails?.training_pdf_url?.length > 0
      ? contentDetails?.training_pdf_url[0]?.url
      : contentDetails?.training_pdf_url;

  return (
    <Container maxWidth="xl">
      <Stack container mt="30px">
        {activeTab === 'video' && <Youtube link={contentDetails?.video_url} />}
        {activeTab === 'document' && (
          <div className="my-pdf-reader">
            <Box display="flex" justifyContent="center">
              <iframe
                src={`https://docs.google.com/viewer?url=${pdfUrl}&embedded=true`}
                width="1200"
                height="580"
                title="pdf-viewer"
                className="my-pdf-reader-iframe"
                id="my-pdf-reader-iframe"
                frameBorder="0"
                style={{ background: 'transparent', backgroundColor: '#ffff' }}
              />
            </Box>
          </div>
        )}
        {activeTab === 'training' && (
          <div className="my-pdf-reader">
            <Box display="flex" justifyContent="center">
              <iframe
                src={`https://docs.google.com/viewer?url=${trainingPdfUrl}&embedded=true`}
                width="1200"
                height="580"
                title="pdf-viewer"
                className="my-pdf-reader-iframe"
                id="my-pdf-reader-iframe"
                frameBorder="0"
                style={{ background: 'transparent', backgroundColor: '#ffff' }}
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
