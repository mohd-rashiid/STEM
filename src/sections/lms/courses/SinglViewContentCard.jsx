import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import DoneIcon from '@mui/icons-material/Done';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StickyNote2Icon from '@mui/icons-material/StickyNote2';
import { Box, Card, Stack, Typography, IconButton } from '@mui/material';
import { MenuBook, ExpandLess, ExpandMore, PlayCircle, TextSnippet } from '@mui/icons-material';

const CourseContentsCard = ({
  courseDetails,
  academyContents,
  studentCourses,
  onContentClick,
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
    // Circular container style
    const iconContainer = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 34,
      height: 34,
      borderRadius: '50%', // Makes it perfectly circular
      mr: 1.5,
      flexShrink: 0, // Prevents shrinking in flex layouts
    };

    // Completed content
    if (isContentCompleted(item?.mainContent?._id)) {
      return (
        <Box
          sx={{
            ...iconContainer,
            backgroundColor: '#4CAF5020',
          }}
        >
          <DoneIcon
            sx={{
              width: 26,
              height: 26,
              color: '#4CAF50',
              borderRadius: '50%',
            }}
          />
        </Box>
      );
    }

    // Video content
    if (item?.mainContent?.video_url) {
      return (
        <Box
          sx={{
            ...iconContainer,
            backgroundColor: '#1A447B20',
            '&:hover': { backgroundColor: '#1A447B30' },
          }}
        >
          <PlayArrowIcon
            sx={{
              width: 26,
              height: 26,
              color: '#1A447B',
              borderRadius: '50%',
            }}
          />
        </Box>
      );
    }

    // PDF content
    if (item?.mainContent?.pdf_url) {
      return (
        <Box
          sx={{
            ...iconContainer,
            backgroundColor: '#1A447B20',
            '&:hover': { backgroundColor: '#1A447B30' },
          }}
        >
          <StickyNote2Icon
            sx={{
              width: 26,
              height: 26,
              color: '#1A447B',
              borderRadius: '50%',
            }}
          />
        </Box>
      );
    }

    // Default content (book)
    return (
      <Box
        sx={{
          ...iconContainer,
          backgroundColor: '#1976d220',
          '&:hover': { backgroundColor: '#1976d230' },
        }}
      >
        <MenuBook
          sx={{
            width: 26,
            height: 26,
            color: '#1976d2',
            borderRadius: '50%',
          }}
        />
      </Box>
    );
  };

  return (
    <Box>
      <Box py={1} px={2.5}>
        <Typography variant="subtitle1" mb={4} fontSize={20}>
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
              mb: 1.5,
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
                <Stack alignItems="center" flexDirection="row" gap={0.2} sx={{ width: '100%' }}>
                  {getIcon(item)}
                  <Stack gap={1} sx={{ width: '100%' }}>
                    <Typography
                      fontSize={14}
                      sx={{
                        fontWeight: 'normal',
                        color: '#121212',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: 'calc(100% - 40px)',
                      }}
                    >
                      {item?.mainContent?.title}
                    </Typography>
                    {!item?.subContents?.length > 0 && (
                      <Stack alignItems="center" flexDirection="row" gap={1}>
                        {item?.mainContent?.is_youtube && (
                          <PlayCircle sx={{ color: '#12121299', fontSize: 18 }} />
                        )}
                        {item?.mainContent?.is_pdf && (
                          <TextSnippet sx={{ color: '#12121299', fontSize: 18 }} />
                        )}
                      </Stack>
                    )}
                  </Stack>
                </Stack>
                {item?.subContents?.length > 0 && (
                  <IconButton onClick={() => toggleDescription(key)}>
                    {expanded[key] ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                )}
              </Box>
            </Link>

            {/* Sub content */}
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
                      <MenuBook sx={{ width: 26, height: 26, mr: 1, color: '#1A447B' }} />
                      <Typography
                        sx={{
                          color: 'black',
                          fontSize: 14,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: 'calc(100% - 40px)',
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
  studentCourses: PropTypes.any,
  onContentClick: PropTypes.any,
  Id: PropTypes.any,
};
