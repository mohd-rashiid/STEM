import PropType from 'prop-types';
import { useSelector } from 'react-redux';

import { Box, Stack, Container } from '@mui/material';

import Youtube from 'src/sections/common/youtube';

export default function TabContent({ activeTab }) {
  const { materialDetails } = useSelector((state) => ({
    materialDetails: state.supportMaterial.materialDetails,
  }));

  console.log("activeTab",activeTab);

  const pdfUrl =
    materialDetails &&
    materialDetails?.pdf_url &&
    materialDetails?.pdf_url[0] &&
    materialDetails?.pdf_url[0]?.url;

  const videoUrl =
    materialDetails &&
    materialDetails?.video_url &&
    materialDetails?.video_url[0] &&
    materialDetails?.video_url[0]?.url;

  const trainingPdfUrl =
    materialDetails &&
    materialDetails?.training_pdf_url &&
    materialDetails?.training_pdf_url[0] &&
    materialDetails?.training_pdf_url[0]?.url;

  return (
    <Container maxWidth="xl">
      <Stack mt="30px">
        {activeTab === 'video' && <Youtube link={videoUrl || materialDetails?.video_url} />}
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
