import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import { Box, Card, CardMedia, Typography, IconButton } from '@mui/material';

import TicIcon from 'src/assets/other/tic_icon.png';
import PdfIcon from 'src/assets/other/pdf_icon.png';
import BookIcon from 'src/assets/other/book_icon.png';
import VedioIcon from 'src/assets/other/vedio_icon.png';

const CourseContentsCard = ({
  courseDetails,
  academyContents,
  studentCourses,
  onContentClick,
  setPageContent,
  count,
  page,
  paths,
  Id,
}) => {
  const [expanded, setExpanded] = useState({});

  const toggleDescription = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isContentCompleted = (contentId) => {
    const studentCourse = studentCourses?.studentCourses?.[0];
    if (studentCourse?.completed_contents) {
      return studentCourse.completed_contents.some(
        (completedContent) => completedContent?.content?._id === contentId
      );
    }
    return false;
  };
  const getIcon = (item) => {
    if (isContentCompleted(item?.mainContent?._id)) {
      return TicIcon;
    }
    if (item?.mainContent?.video_url) {
      return VedioIcon;
    }
    if (item?.mainContent?.pdf_url) {
      return PdfIcon;
    }
    return BookIcon;
  };

  return (
    <Box p={1}>
      <Typography variant="subtitle1" mb={2} fontSize={20}>
        {courseDetails?.title}
      </Typography>
      <Typography fontWeight="bold" sx={{ color: '#989898' }}>
        Contents ({academyContents?.total})
      </Typography>

      <Box sx={{ maxHeight: '700px', overflowY: 'auto' }} className="custom-scrollbar">
        {academyContents?.contents?.map((item, key) => (
          <Card
            key={key}
            sx={{
              borderRadius: 0,
              py: 1,
              cursor: 'pointer',
              border: 'none',
              boxShadow: 'none',
              backgroundColor: Id === item?.mainContent?._id ? '#EFF1F4' : 'transparent'

            }}
          >
            <Link
              // to={paths.public.course_content_view(item?.mainContent?._id)}
              style={{ textDecoration: 'none' }}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                onClick={() => onContentClick(item?.mainContent?._id)}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <CardMedia
                    component="img"
                    image={getIcon(item)}
                    alt="icon"
                    sx={{ width: 30, height: 30 }}
                  />
                  <Typography fontSize={14} sx={{ color: '#121212', fontWeight: 500 }}>
                    {item?.mainContent?.title}
                  </Typography>
                </Box>
                {item?.subContents?.length > 0 && (
                  <IconButton onClick={() => toggleDescription(key)}>
                    {expanded[key] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                )}
              </Box>
            </Link>

            {!item?.subContents?.length > 0 && (
              <Box display="flex" gap={1} ml={4} mt={1}>
                {item?.mainContent?.is_youtube && (
                  <PlayCircleIcon sx={{ color: '#12121299', fontSize: 20 }} />
                )}
                {item?.mainContent?.is_pdf && (
                  <TextSnippetIcon sx={{ color: '#12121299', fontSize: 20 }} />
                )}
              </Box>
            )}

            {expanded[key] && (
              <Box pl={4} pt={2} >
                {item?.subContents?.map((subItem, subKey) => (
                  <Link
                    key={subKey}
                    // to={paths.public.course_content_view(subItem?._id)}
                    style={{ textDecoration: 'none' }}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      p={1}
                      mb={2}
                      onClick={() => onContentClick(subItem?._id)}
                      sx={{ backgroundColor: Id === subItem?._id ? '#EFF1F4' : 'transparent' }}

                    >
                      <CardMedia
                        component="img"
                        image={BookIcon}
                        alt="icon"
                        sx={{ width: 20, height: 20, mr: 1 }}
                      />{' '}
                      <Typography sx={{ color: 'black' }} fontSize={14}>
                        {subItem?.title}
                      </Typography>
                    </Box>
                  </Link>
                ))}
              </Box>
            )}
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default CourseContentsCard;

CourseContentsCard.propTypes = {
  courseDetails: PropTypes.any,
  academyContents: PropTypes.any,
  paths: PropTypes.any,
  setPageContent: PropTypes.any,
  count: PropTypes.any,
  page: PropTypes.any,
  studentCourses: PropTypes.any,
  onContentClick: PropTypes.any,
  Id: PropTypes.any,
};
