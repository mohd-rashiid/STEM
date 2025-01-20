import PropTypes from 'prop-types';

import { Box, Grid, Card, Typography, CardContent } from '@mui/material';

const Sidebar = ({ courseCategoriesList, setSelectedCourseCategory }) => {
  const categoryList = courseCategoriesList?.courseCategories || [];

  return (
    <Box
      sx={{
        backgroundColor: '#EAF4FE', // Light blue background
        height: { md: 560 },
        py: { xs: 10, md: 2 },
        overflow: 'auto',
        position: 'relative',
        px: 3, // Add some padding
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, color: '#1A447B' }}>
        Select your courses
      </Typography>
      <Grid container spacing={1}>
        {categoryList.map((course, index) => (
          <Grid item xs={12} sm={4} md={4} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                textAlign: 'center',
                backgroundColor: '#FFFFFF',
                borderRadius:0,
                height:70,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: '#EFF4FF',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                },
              }}
              onClick={() =>
                setSelectedCourseCategory({
                  title: course?.title,
                  _id: course?._id,
                })
              }
            >
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  p: 1,
                }}
              >
                {/* Replace with actual icons if available */}
                {/* <Box
                  sx={{
                    fontSize: 30,
                    color: '#1A447B',
                    mb: 1,
                  }}
                >
                 Icon
                </Box> */}
                <Typography
                  variant="body2"
                  sx={{ color: '#1A447B', fontWeight: 500 }}
                >
                  {course?.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Sidebar;

Sidebar.propTypes = {
  courseCategoriesList: PropTypes.shape({
    courseCategories: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        icon: PropTypes.node, // Optional icon for the category
      })
    ),
  }),
  setSelectedCourseCategory: PropTypes.func.isRequired,
};
