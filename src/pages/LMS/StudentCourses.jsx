import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router';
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
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getStudentCourses } from 'src/server/api/student';
import exclusiveImage from 'src/assets/other/imageExclusive.svg';

import Label from 'src/components/label';
import Image from 'src/components/image';
import EmptyContent from 'src/components/empty-content';

const ITEMS_PER_PAGE = 8;

export default function StudentCourses() {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Initialize navigate

  const { studentCourses } = useSelector((state) => ({
    studentCourses: state.student.studentCourses,
    loading: state.student.loading,
  }));

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const credentials = {
      search,
      page,
      limit: ITEMS_PER_PAGE,
    };
    dispatch(getStudentCourses(credentials));
  }, [dispatch, search, page]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const total = studentCourses?.total || 0;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const displayedCourses = studentCourses?.studentCourses || [];

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, background: '#f8f9fc', minHeight: '100vh' }}>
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
          My learning
        </Typography>
        <Typography
          variant="body1"
          sx={{ cursor: 'pointer', color: '#1A447B', fontWeight: 500, fontSize: '14px' }}
          onClick={handleGoBack}
        >
          Go back
        </Typography>
      </Box>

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

        <Grid container spacing={2} mt={2}>
          {total === 0 ? (
            <Grid item xs={12}>
              <EmptyContent filled title="No enrolled courses" sx={{ py: 10 }} />
            </Grid>
          ) : (
            displayedCourses.map((course) => (
              <Grid item xs={12} sm={6} md={3} key={course.id}>
                <Card
                  sx={{
                    borderRadius: 2,
                    boxShadow: 1,
                    overflow: 'hidden',
                    transition: '0.3s',
                    '&:hover': { boxShadow: 4 },
                    height: '100%', // Ensure all cards have the same height
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Link
                    to={paths.public.course_view(course?.course?.title.replace(/\s+/g, '-'))}
                    style={{ textDecoration: 'unset', flexGrow: 1 }}
                  >
                    <CardMedia
                      component="img"
                      height="180"
                      image={course?.course?.images?.[0]?.url}
                      alt={course.title}
                    />
                    {course?.course?.is_exclusive && (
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
                    <CardContent sx={{ position: 'relative', flexGrow: 1 }}>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          mt: 1,
                          flexWrap: 'wrap',
                          rowGap: 1,
                        }}
                      >
                        {course?.course?.grades?.map((grade, index) => (
                          <Label
                            key={index}
                            variant="soft"
                            sx={{
                              background: '#FFF6E5',
                              color: '#66625C',
                              borderRadius: 2,
                              fontSize: '0.75rem',
                              height: 24,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {grade?.title}
                          </Label>
                        ))}
                      </Stack>

                      <Typography
                        fontSize={14}
                        fontWeight={600}
                        mt={1.5}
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
                        value={course.completion_percentage}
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
                        {Math.ceil(course.completion_percentage)}% completed{' '}
                      </Typography>
                    </CardContent>
                  </Link>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </Box>

      <Stack sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5, mb: 4 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          className="custom-pagination"
        />
      </Stack>
    </Box>
  );
}
