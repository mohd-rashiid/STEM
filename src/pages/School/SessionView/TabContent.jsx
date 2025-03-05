import { useState } from 'react';
import PropType from 'prop-types';
import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@react-pdf-viewer/core/lib/styles/index.css';
import { useDispatch, useSelector } from 'react-redux';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';

import { Box, Stack, Divider, Container, Typography } from '@mui/material';

import { createCompletedStudentCourseContent } from 'src/server/api/student';

import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content/empty-content';

import Youtube from './youtube';

export default function TabContent({ activeTab, studentCourses }) {
  const dispatch = useDispatch();
  const { academycontentDetails } = useSelector((state) => ({
    academycontentDetails: state.content.academycontentDetails,
  }));

  const studentCourseId = studentCourses?.studentCourses?.[0]?._id;
  const contentId = academycontentDetails?.content?._id;

  const [numPages, setNumPages] = useState(null);
  console.log(numPages); // do not remove

  const onDocumentLoadSuccess = ({ Pages }) => {
    setNumPages(Pages);
  };

  const handleCompletedContent = () => {
    const completed_contents = [
      {
        content: contentId,
      },
    ];
    const credentials = {
      studentCourseId,
      state: { completed_contents },
      dispatch,
    };
    dispatch(createCompletedStudentCourseContent(credentials));
  };

  const handleVideoStateChange = (event) => {
    // Check if the video has ended
    if (event.data === 0) {
      handleCompletedContent(); // Call the API to mark the content as completed
    }
  };

  const pdfUrl =
    academycontentDetails?.content?.pdf_url?.length > 0 &&
    academycontentDetails?.content?.pdf_url[0]?.url;
  const trainingPdfUrl =
    academycontentDetails?.content?.training_pdf_url?.length > 0 &&
    academycontentDetails?.content?.training_pdf_url[0]?.url;

  const renderContent = () => {
    switch (activeTab) {
      case 'video':
        if (
          !academycontentDetails?.content?.is_youtube ||
          !academycontentDetails?.content?.video_url
        ) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <>
            <Youtube
              link={academycontentDetails?.content?.video_url}
              onStateChange={handleVideoStateChange}
              controls={false}
            />
            <Box mb={5} mt={4}>
              {academycontentDetails?.content?.description && (
                <Typography alignItems="start" sx={{ color: '#637381' }}>
                  {parse(academycontentDetails?.content?.description)}
                  <Divider />
                </Typography>
              )}
            </Box>
          </>
        );

      case 'document':
        if (!academycontentDetails?.content?.is_pdf || !pdfUrl) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600, mb: 3 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={pdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );

      case 'training':
        if (!trainingPdfUrl) {
          return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
        }
        return (
          <Scrollbar sx={{ maxHeight: 600 }}>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`}
            >
              <Viewer
                fileUrl={trainingPdfUrl}
                defaultScale={SpecialZoomLevel.PageWidth}
                onDocumentLoad={onDocumentLoadSuccess}
              />
            </Worker>
          </Scrollbar>
        );

      default:
        return <EmptyContent filled title="No Data" sx={{ py: 10, mt: 2, mb: 5 }} />;
    }
  };

  return (
    <Container maxWidth='xl' disableGutters >
      <Stack sx={{ pt: '30px', width: '100%' }}>
        {renderContent()}
      </Stack>
    </Container>
  );
}

TabContent.propTypes = {
  activeTab: PropType.any,
  studentCourses: PropType.any,
};
