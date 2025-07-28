import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Card,
  Grid,
  Stack,
  TextField,
  CardMedia,
  Typography,
  Pagination,
  CardContent,
  LinearProgress,
  Tabs,
  Tab,
  Snackbar,
  Alert,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';
import { getSchoolStudentCourses, getStudentCourses } from 'src/server/api/student';
import exclusiveImage from 'src/assets/other/imageExclusive.svg';

import Label from 'src/components/label';
import Image from 'src/components/image';
import EmptyContent from 'src/components/empty-content';
import { activeSnack } from 'src/server/store/common';

const ITEMS_PER_PAGE = 8;

export default function StudentCourses() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { studentCourses, schoolCourses } = useSelector((state) => ({
    studentCourses: state.student.studentCourses,
    schoolCourses: state.student.schoolCourses,
    loading: state.student.loading,
  }));

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState('academy'); // academy | school
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  useEffect(() => {
    const credentials = {
      search,
      page,
      limit: ITEMS_PER_PAGE,
    };
    if (activeTab === 'academy') {
      dispatch(getStudentCourses(credentials));
    } else {
      dispatch(getSchoolStudentCourses(credentials));
    }
  }, [dispatch, search, page, activeTab]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setPage(1);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleViewMoreCourses = () => {
    navigate(paths.public.academy_landing);
  };

  // const handleSingleView = (item) => {
  //   if (item?.school) {
  //     if (!item?.school?.is_subscribed) {
  //       dispatch(activeSnack({ type: 'warning', message: 'Course is Locked' }));
  //       return;
  //     }
  //   }

  //   navigate(paths.public.course_view(item?.course?.title.replace(/\s+/g, '-')));
  // };

  const handleSingleView = (item) => {
    const today = new Date();
    const todayDate = moment(today).format('DD-MM-yyyy');
    const endDate = moment(item?.school?.current_subscription?.end_date).format('DD-MM-yyyy');

    const parseDate = (dateString) => {
      const [day, month, year] = dateString.split('-');
      return new Date(year, month - 1, day); // month is zero-based
    };
    const date = parseDate(todayDate);
    const end = parseDate(endDate);
    const isSubscribed =
    item?.school && item?.school?.current_subscription?.payment_status === 'paid' && end > date;


    if (isSubscribed === false) {
      dispatch(activeSnack({ type: 'warning', message: 'Course is Locked' }));
      return;
    }

    const courseTitle = item?.course?.title?.trim();

    const formattedTitle = courseTitle.replace(/\s+/g, '-');
    navigate(paths.public.course_view(formattedTitle));
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ open: false, message: '' });
  };

  const currentData =
    activeTab === 'academy' ? studentCourses?.studentCourses : schoolCourses?.studentCourses;
  const total = activeTab === 'academy' ? studentCourses?.total || 0 : schoolCourses?.total || 0;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, background: '#f8f9fc', minHeight: '100vh' }}>
      {/* Top Header */}
      <Box
        sx={{
          maxWidth: 1000,
          mx: { xs: 1, md: 'auto' },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          mt: 3,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          My Learning
        </Typography>
        <Stack direction="row" spacing={2}>
          <Typography
            variant="body1"
            sx={{ cursor: 'pointer', color: '#1A447B', fontWeight: 600, fontSize: '14px' }}
            onClick={handleViewMoreCourses}
          >
            For More Courses
          </Typography>
          <Typography
            variant="body1"
            sx={{ cursor: 'pointer', color: '#1A447B', fontWeight: 500, fontSize: '14px' }}
            onClick={handleGoBack}
          >
            Go back
          </Typography>
        </Stack>
      </Box>

      {/* Card Wrapper */}
      <Box
        sx={{
          maxWidth: 1000,
          mx: 'auto',
          backgroundColor: '#F5F5F5',
          p: 3,
          borderRadius: 2,
          boxShadow: 2,
        }}
      >
        {/* Tabs */}
        <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 2 }} indicatorColor="primary">
          <Tab label="Academy Courses" value="academy" />
          <Tab label="School Courses" value="school" />
        </Tabs>
        {/* Search */}
        <TextField
          sx={{
            borderRadius: 1,
            '& input': { py: 1.2 },
            width: { xs: '100%', md: '35%' },
            mb: 2,
          }}
          placeholder="Search..."
          variant="outlined"
          size="medium"
          value={search}
          onChange={handleSearch}
        />

        {/* Courses Grid */}
        <Grid container spacing={2} mt={2}>
          {total === 0 ? (
            <Grid item xs={12}>
              <EmptyContent filled title="No enrolled courses" sx={{ py: 10 }} />
            </Grid>
          ) : (
            currentData?.map((courseItem) => {
              const { course, id, completion_percentage } = courseItem;
              return (
                <Grid item xs={12} sm={6} md={3} key={id}>
                  <Card
                    sx={{
                      borderRadius: 2,
                      boxShadow: 1,
                      overflow: 'hidden',
                      transition: '0.3s',
                      '&:hover': { boxShadow: 4 },
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleSingleView(courseItem)}
                  >
                    <CardMedia
                      component="img"
                      height="180"
                      image={course?.images?.[0]?.url}
                      alt={course.title}
                    />
                    {course?.is_exclusive && (
                      <Image
                        alt="exclusive badge"
                        src={exclusiveImage}
                        sx={{
                          position: 'absolute',
                          top: 157,
                          right: 18,
                          width: 50,
                          height: 'auto',
                        }}
                      />
                    )}

                    <Box
                      sx={{
                        mt: 2.5,
                        ml: 2,
                        minHeight: 32,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 0.5,
                      }}
                    >
                      {course?.grades?.length > 0 && (
                        <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap' }}>
                          {course?.grades.map((grade, index) => (
                            <Box key={index} sx={{ minWidth: 50 }}>
                              <Label
                                variant="soft"
                                sx={{
                                  backgroundColor: '#FFF6E5',
                                  borderRadius: 2,
                                  fontWeight: 'normal',
                                  fontSize: 12,
                                  padding: '2px 6px',
                                }}
                              >
                                {grade.title}
                              </Label>
                            </Box>
                          ))}
                        </Stack>
                      )}
                    </Box>

                    <CardContent sx={{ position: 'relative', flexGrow: 1 }}>
                      <Typography
                        fontSize={14}
                        fontWeight={600}
                        mt={1}
                        mb={1}
                        sx={{
                          color: '#1A447B',
                          minHeight: '3em',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {course.title}
                      </Typography>

                      <LinearProgress
                        variant="determinate"
                        value={completion_percentage}
                        sx={{
                          height: 5,
                          borderRadius: 1,
                          backgroundColor: '#e0e0e0',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: '#1A447B',
                          },
                        }}
                      />
                      <Typography
                        sx={{
                          color: 'black',
                          fontSize: 12,
                          fontWeight: 500,
                          marginTop: 0.5,
                        }}
                      >
                        {Math.ceil(completion_percentage)}% completed
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })
          )}
        </Grid>
      </Box>

      {/* Pagination */}
      <Stack sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5, mb: 4 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          className="custom-pagination"
        />
      </Stack>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="warning" onClose={handleCloseSnackbar} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
