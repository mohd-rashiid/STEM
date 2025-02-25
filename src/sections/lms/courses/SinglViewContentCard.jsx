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
  setContentId,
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
    <Box>
      <Box py={1} px={2.5}>
        <Typography variant="subtitle1" mb={2} fontSize={20}>
          {courseDetails?.title}
        </Typography>
        <Typography fontWeight="bold" sx={{ color: '#989898' }}>
          Contents ({academyContents?.total})
        </Typography>
      </Box>
      <Box sx={{ maxHeight: '700px', overflowY: 'auto' }} className="custom-scrollbar">
        {academyContents?.contents?.map((item, key) => (
          <Card
            key={key}
            sx={{
              borderRadius: 0,
              cursor: 'pointer',
              border: 'none',
              boxShadow: 'none',
            }}
          >
            <Link style={{ textDecoration: 'none' }}>
              <Box
                display="flex"
                alignItems="center"
                py={1}
                px={2.5}
                pr={7}
                justifyContent="space-between"
                onClick={() => onContentClick(item?.mainContent?._id)}
                sx={{ backgroundColor: Id === item?.mainContent?._id ? '#EFF1F4' : 'transparent' }}
              >
                <Box display="flex" flexDirection="column" gap={1} sx={{ width: '100%' }}>
                  <Box display="flex" alignItems="center" gap={1} sx={{ width: '100%' }}>
                    <CardMedia
                      component="img"
                      image={getIcon(item)}
                      alt="icon"
                      sx={{ width: 30, height: 30 }}
                    />
                    <Typography 
                      fontSize={14} 
                      sx={{ 
                        color: '#121212', 
                        fontWeight: 500, 
                        whiteSpace: 'nowrap', 
                        overflow: 'hidden', 
                        textOverflow: 'ellipsis', 
                        maxWidth: 'calc(100% - 40px)' // Adjust the maxWidth as needed
                      }}
                    >
                      {item?.mainContent?.title}
                    </Typography>
                  </Box>
                  {!item?.subContents?.length > 0 && (
                    <Box display="flex" gap={1} ml={4}>
                      {item?.mainContent?.is_youtube && (
                        <PlayCircleIcon sx={{ color: '#12121299', fontSize: 20 }} />
                      )}
                      {item?.mainContent?.is_pdf && (
                        <TextSnippetIcon sx={{ color: '#12121299', fontSize: 20 }} />
                      )}
                    </Box>
                  )}
                </Box>
                {item?.subContents?.length > 0 && (
                  <IconButton onClick={() => toggleDescription(key)}>
                    {expanded[key] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                )}
              </Box>
            </Link>

            {expanded[key] && (
              <Box>
                {item?.subContents?.map((subItem, subKey) => (
                  <Link key={subKey} style={{ textDecoration: 'none' }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      mb={1.3}
                      py={1.5}
                      px={2.3}
                      onClick={() => onContentClick(subItem?._id)}
                      sx={{
                        backgroundColor: Id === subItem?._id ? '#EFF1F4' : 'transparent',
                        ml: 6,
                        pl: 2,
                        pr: 2,
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={BookIcon}
                        alt="icon"
                        sx={{ width: 26, height: 26, mr: 1 }}
                      />
                      <Typography 
                        sx={{ 
                          color: 'black', 
                          fontSize: 14, 
                          whiteSpace: 'nowrap', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          maxWidth: 'calc(100% - 40px)' // Adjust the maxWidth as needed
                        }}
                      >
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
  setContentId: PropTypes.any,
};