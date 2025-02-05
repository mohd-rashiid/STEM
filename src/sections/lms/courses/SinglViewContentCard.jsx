import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

// import LockIcon from '@mui/icons-material/Lock';
// import FolderIcon from '@mui/icons-material/Folder';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import { Box, Card, Stack, Typography, IconButton, Pagination } from '@mui/material';

const CourseContentsCard = ({
  courseDetails,
  academyContents,
  setPageContent,
  count,
  page,
  paths,
}) => {
  const [expanded, setExpanded] = useState({});

  const toggleDescription = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  console.log('academyContents', academyContents);

  return (
    <Box>
      <Typography variant="subtitle1" mb={2} fontSize={20}>
        {courseDetails?.title}
      </Typography>
      <Typography fontWeight="bold" sx={{ color: '#989898' }}>
        Contents ({academyContents?.total})
      </Typography>

      <Box sx={{ maxHeight: '700px', overflowY: 'auto' }}>
        {academyContents?.contents?.map((item, key) => (
          <Card key={key} sx={{ borderRadius: 0, p: 2, cursor: 'pointer' }}>
            <Link
              to={paths.auth.course_content_view(item?.mainContent?._id)}
              style={{ textDecoration: 'none' }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box display="flex" flexDirection="column" gap={1}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography fontSize={14} sx={{ color: 'black' }}>
                      {item?.mainContent?.title}
                    </Typography>
                    {item?.subContents?.length > 0 && (
                      <IconButton onClick={() => toggleDescription(key)}>
                        {expanded[key] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </IconButton>
                    )}
                  </Box>
                  {!item?.subContents?.length > 0 && (
                    <Box display="flex" gap={1} ml={0}>
                      {item?.mainContent?.video_url && (
                        <PlayCircleIcon sx={{ color: '#12121299', fontSize: 20 }} />
                      )}
                      {item?.mainContent?.pdf_url && (
                        <TextSnippetIcon sx={{ color: '#12121299', fontSize: 20 }} />
                      )}
                    </Box>
                  )}
                </Box>
              </Box>
            </Link>

            {expanded[key] && (
              <Box pl={4} pt={2}>
                {item?.subContents?.map((subItem, subKey) => (
                  <Link
                    key={subKey}
                    to={paths.auth.course_content_view(subItem?._id)}
                    style={{ textDecoration: 'none' }}
                  >
                    <Box display="flex" alignItems="center" mb={2}>
                      <PlayCircleIcon sx={{ color: 'gray', mr: 1 }} />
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

      {academyContents?.total > 10 && (
        <Stack>
          <Pagination
            onChange={(e, value) => setPageContent(value)}
            count={count}
            page={page}
            sx={{ mt: 2, [`& .MuiPagination-ul`]: { justifyContent: 'center' } }}
          />
        </Stack>
      )}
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
};
