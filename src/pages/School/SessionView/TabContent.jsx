import PropType from 'prop-types';
import { useSelector } from 'react-redux';

import { Box, Stack, Container } from '@mui/material';

import EmptyContent from 'src/components/empty-content/empty-content';

import Youtube from 'src/sections/common/youtube';

// import Youtube from 'src/sections/common/youtube';

export default function TabContent({ activeTab }) {
  const { contentDetails } = useSelector((state) => ({
    contentDetails: state.content.contentDetails,
  }));

  const pdfUrl = contentDetails?.pdf_url?.length > 0 && contentDetails?.pdf_url[0]?.url;
  const trainingPdfUrl =
    contentDetails?.training_pdf_url?.length > 0 && contentDetails?.training_pdf_url[0]?.url;

  return (
    <Container maxWidth="xl">
       {!pdfUrl && !contentDetails?.video_url && !trainingPdfUrl && (
          <EmptyContent filled title="No Data" sx={{ py: 10 }} />
        )}
      <Stack container mt="30px">
        {activeTab === 'video' && <Youtube link={contentDetails?.video_url} />}
        {activeTab === 'document' && pdfUrl && (
          <div className="my-pdf-reader">
            <Box display="flex" justifyContent="center" className='my-pdf-reader'>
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
        {activeTab === 'training' && trainingPdfUrl && (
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
