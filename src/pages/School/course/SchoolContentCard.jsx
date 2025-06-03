import moment from 'moment';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import DoneIcon from '@mui/icons-material/Done';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StickyNote2Icon from '@mui/icons-material/StickyNote2';
import LockIcon from '@mui/icons-material/Lock';
import { Box, Card, Stack, Typography, IconButton, Collapse } from '@mui/material';
import { MenuBook, PlayCircle, TextSnippet, ExpandMore } from '@mui/icons-material';

const CourseContentsCard = ({
  courseDetails,
  schoolContents,
  schoolCourses,
  onContentClick,
  studentProfile,
  Id,
}) => {
  const [expandedItems, setExpandedItems] = useState([]);

  const isSubscribed = studentProfile?.current_subscription?.payment_status === 'paid';
  const today = new Date();
  const todayDate = moment(today).format('DD-MM-yyyy');
  const endDate = moment(studentProfile?.current_subscription?.end_date).format('DD-MM-yyyy');

  const parseDate = (dateString) => {
    const [day, month, year] = dateString.split('-');
    return new Date(year, month - 1, day);
  };

  const toggleExpand = (index) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const isContentCompleted = (contentItem) => {
    const schoolCourse = schoolCourses;
    if (!schoolCourse?.completed_contents) return false;
    return schoolCourse?.completed_contents.some(
      (c) => c.content?._id === contentItem?.mainContent?._id
    );
  };

  const getIcon = (item) => {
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

    if (isContentCompleted(item)) {
      return (
        <Stack sx={{ ...iconContainer, backgroundColor: '#4CAF5020' }}>
          <DoneIcon sx={{ width: 26, height: 26, color: '#4CAF50' }} />
        </Stack>
      );
    }

    if (item?.mainContent?.video_url) {
      return (
        <Stack sx={{ ...iconContainer, backgroundColor: '#1A447B20' }}>
          <PlayArrowIcon sx={{ width: 26, height: 26, color: '#1A447B' }} />
        </Stack>
      );
    }

    if (item?.mainContent?.pdf_url) {
      return (
        <Stack sx={{ ...iconContainer, backgroundColor: '#1A447B20' }}>
          <StickyNote2Icon sx={{ width: 26, height: 26, color: '#1A447B' }} />
        </Stack>
      );
    }

    return (
      <Stack sx={{ ...iconContainer, backgroundColor: '#1976d220' }}>
        <MenuBook sx={{ width: 26, height: 26, color: '#1976d2' }} />
      </Stack>
    );
  };

  return (
    <Box>
      <Box py={{ xs: 4, md: 1 }} px={2.5}>
        <Typography variant="subtitle1" mb={3} mt={3} fontSize={20}>
          {courseDetails?.title}
        </Typography>
        <Typography fontWeight="bold" sx={{ color: '#989898' }}>
          Contents ({schoolContents?.total})
        </Typography>
      </Box>

      <Box sx={{ maxHeight: '700px', overflowY: 'auto' }} className="custom-scrollbar">
        {schoolContents?.contents?.map((item, key) => {
          const isLocked = !item?.mainContent?.is_free;
          const isExpanded = expandedItems.includes(key);

          return (
            <Card
              key={key}
              sx={{
                borderRadius: 0,
                border: 'none',
                boxShadow: 'none',
                mb: 1.5,
              }}
            >
              <Stack
                alignItems="center"
                py={1}
                px={2.5}
                pr={1.5}
                justifyContent="space-between"
                direction="row"
                sx={{
                  backgroundColor: Id === item?.mainContent?._id ? '#EFF1F4' : 'transparent',
                }}
              >
                {/* Content Info (clickable if not locked) */}
                <Stack
                  alignItems="center"
                  flexDirection="row"
                  gap={0.5}
                  sx={{
                    flexGrow: 1,
                    overflow: 'hidden',
                    cursor: isLocked ? 'not-allowed' : 'pointer',
                  }}
                  onClick={() => {
                    if (!isLocked) onContentClick(item?.mainContent?._id);
                  }}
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
                        maxWidth: '200px',
                      }}
                    >
                      {item?.mainContent?.title}
                    </Typography>

                    <Stack direction="row" alignItems="center" gap={1}>
                      {!item?.subContents?.length > 0 && item?.mainContent?.is_youtube && (
                        <PlayCircle sx={{ color: '#12121299', fontSize: 18 }} />
                      )}
                      {!item?.subContents?.length > 0 && item?.mainContent?.is_pdf && (
                        <TextSnippet sx={{ color: '#12121299', fontSize: 18 }} />
                      )}
                      {isLocked && <LockIcon sx={{ color: '#808080' }} fontSize="small" />}
                    </Stack>
                  </Stack>
                </Stack>

                {/* Expand Button (always clickable if subContents exist) */}
                {item?.subContents?.length > 0 && (
                  <IconButton onClick={() => toggleExpand(key)} size="small">
                    <ExpandMore
                      sx={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </IconButton>
                )}
              </Stack>

              {/* Expandable Sub-Contents */}
              {item?.subContents?.length > 0 && (
                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                  <Box>
                    {item?.subContents?.map((subItem, subKey) => {
                      const isSubLocked = !subItem?.is_free;
                      const isSubCompleted = schoolCourses?.completed_contents?.some(
                        (c) => c.content?._id === subItem?._id
                      );

                      return (
                        <Link
                          key={subKey}
                          style={{
                            textDecoration: 'none',
                            pointerEvents: isSubLocked ? 'none' : 'auto',
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            mb={1.3}
                            py={1.5}
                            px={2.3}
                            onClick={() => {
                              if (!isSubLocked) onContentClick(subItem?._id);
                            }}
                            sx={{
                              backgroundColor: Id === subItem?._id ? '#EFF1F4' : 'transparent',
                              ml: 6,
                              pl: 2,
                              pr: 2,
                              cursor: isSubLocked ? 'not-allowed' : 'pointer',
                              borderRadius: 1,
                              transition: 'background-color 0.2s',
                              '&:hover': {
                                backgroundColor: isSubLocked ? 'transparent' : '#F5F7FA',
                              },
                            }}
                          >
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
                                <DoneIcon sx={{ width: 26, height: 26, color: '#4CAF50' }} />
                              ) : (
                                <MenuBook sx={{ width: 26, height: 26, color: '#1A447B' }} />
                              )}
                            </Stack>

                            <Typography
                              sx={{
                                color: isSubLocked ? '#B0B0B0' : 'black',
                                fontSize: 14,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                maxWidth: 'calc(100% - 70px)',
                                ml: 1,
                              }}
                            >
                              {subItem?.title}
                            </Typography>

                            {isSubLocked && (
                              <LockIcon sx={{ color: '#808080', ml: 'auto' }} fontSize="small" />
                            )}
                          </Stack>
                        </Link>
                      );
                    })}
                  </Box>
                </Collapse>
              )}
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

CourseContentsCard.propTypes = {
  courseDetails: PropTypes.any,
  schoolContents: PropTypes.any,
  schoolCourses: PropTypes.any,
  onContentClick: PropTypes.func,
  studentProfile: PropTypes.any,
  Id: PropTypes.any,
};

export default CourseContentsCard;
