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
  
    console.log('studentCourse',studentCourses);

  const isContentCompleted = (contentItem) => {
    const studentCourse = studentCourses?.studentCourses?.[0];
    if (!studentCourse?.completed_contents) return false;

    // Check direct completion
    const isDirectCompleted = studentCourse?.completed_contents.some(
      (c) => c.content._id === contentItem?.mainContent._id
    );
    if (isDirectCompleted) return true;

    // // Check subcontent completion
    // if (contentItem.subContents?.length > 0) {
    //   const subIds = contentItem.subContents.map((sub) => sub._id);
    //   return subIds.every((subId) =>
    //     studentCourse.completed_contents.some((c) => c.content._id === subId)
    //   );
    // }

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
      borderRadius: '50%',
      mr: 1.5,
      flexShrink: 0,
    };

    // Check completion status first - shows checkmark if completed
    if (isContentCompleted(item)) {
      return (
        <Stack
          sx={{
            ...iconContainer,
            backgroundColor: '#4CAF5020',
            '&:hover': { backgroundColor: '#4CAF5030' },
          }}
        >
          <DoneIcon
            sx={{
              width: 26,
              height: 26,
              color: '#4CAF50',
            }}
          />
        </Stack>
      );
    }

    // Video content
    if (item?.mainContent?.video_url) {
      return (
        <Stack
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
            }}
          />
        </Stack>
      );
    }

    // PDF content
    if (item?.mainContent?.pdf_url) {
      return (
        <Stack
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
            }}
          />
        </Stack>
      );
    }

    // Default content (book icon)
    return (
      <Stack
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
          }}
        />
      </Stack>
    );
  };

  return (
    <Box>
      <Box py={{ xs: 4, md: 1 }} px={2.5}>
        <Typography variant="subtitle1" mb={3} fontSize={20}>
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
              <Stack
                alignItems="center"
                py={1}
                px={2.5}
                pr={1.5} // Adjusted padding for spacing from the right
                justifyContent="space-between"
                direction="row"
                onClick={() => onContentClick(item?.mainContent?._id)}
                sx={{ backgroundColor: Id === item?.mainContent?._id ? '#EFF1F4' : 'transparent' }}
                width="100%"
              >
                {/* Left Content */}
                <Stack
                  alignItems="center"
                  flexDirection="row"
                  gap={0.5}
                  sx={{ flexGrow: 1, overflow: 'hidden' }}
                >
                  {getIcon(item)}
                  <Stack
                    gap={0.5}
                    sx={{ flexShrink: 1, maxWidth: 'calc(100% - 50px)', overflow: 'hidden' }}
                  >
                    <Typography
                      fontSize={14}
                      sx={{
                        fontWeight: 'normal',
                        color: '#121212',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '200px', // Set a reasonable max width
                      }}
                    >
                      {item?.mainContent?.title}
                    </Typography>

                    {/* Icons below the title */}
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

                {/* Expand/Collapse Button */}
                {item?.subContents?.length > 0 && (
                  <IconButton onClick={() => toggleDescription(key)} sx={{ ml: 1 }}>
                    {expanded[key] ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                )}
              </Stack>
            </Link>

            {/* Sub content */}
            {expanded[key] && (
              <Box>
                {item?.subContents?.map((subItem, subKey) => {
                  const isSubCompleted =
                    studentCourses?.studentCourses?.[0]?.completed_contents?.some(
                      (c) => c.content._id === subItem._id
                    );

                  return (
                    <Link key={subKey} style={{ textDecoration: 'none' }}>
                      <Stack
                        direction="row"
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
                        {/* Icon Container */}
                        <Stack
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 34,
                            height: 34,
                            borderRadius: '50%',
                            mr: 1.5,
                          }}
                        >
                          {isSubCompleted ? (
                            <DoneIcon
                              sx={{
                                width: 26,
                                height: 26,
                                color: '#4CAF50',
                              }}
                            />
                          ) : (
                            <MenuBook
                              sx={{
                                width: 26,
                                height: 26,
                                color: '#1A447B',
                              }}
                            />
                          )}
                        </Stack>

                        <Typography
                          sx={{
                            color: 'black',
                            fontSize: 14,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            maxWidth: 'calc(100% - 40px)',
                            ml: 1,
                          }}
                        >
                          {subItem?.title}
                        </Typography>
                      </Stack>
                    </Link>
                  );
                })}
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
