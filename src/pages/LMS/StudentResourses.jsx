import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Card, Grid, Stack, TextField, Pagination, Typography } from '@mui/material';

import noResourseImg from 'src/assets/other/no_resourses.png';
import { getAllStudentResourses } from 'src/server/api/student';

import Image from 'src/components/image';

import ResourceItem from 'src/sections/Resource/resource-item';

export default function StudentResourses() {
  const dispatch = useDispatch();
  const { studentResources } = useSelector((state) => ({
    studentResources: state.student.studentResources,
    loading: state.student.loading,
  }));

  const ITEMS_PER_PAGE = 8;
  const total = studentResources?.total || 0;

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const credentials = { search, page, limit: ITEMS_PER_PAGE, dispatch };
    dispatch(getAllStudentResourses(credentials));
  }, [dispatch, page, search]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <Grid spacing={3} mb={5} alignItems="stretch">
      <Card
        sx={{
          p: 3,
          backgroundColor: '#F5F5F5',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <TextField
          sx={{ borderRadius: 1, '& input': { py: 1.2 }, width: { xs: '100%', md: '50%' }, mb: 2 }}
          placeholder="Search..."
          variant="outlined"
          size="large"
          value={search}
          onChange={handleSearch}
        />

        {total === 0 ? (
          <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <Image
              alt="no resource img"
              src={noResourseImg}
              sx={{ width: '150px', height: '236px' }}
            />
            <Typography sx={{ color: '#637381', fontSize: '14px' }}>
              {' '}
              No resources availible{' '}
            </Typography>
          </Stack>
        ) : (
          <Box
            gap={3}
            display="grid"
            mt={2}
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
          >
            {(studentResources?.resources || []).map((row, index) => (
              <ResourceItem folder={row} index={index} />
            ))}
          </Box>
        )}
      </Card>

      {total > 0 && (
        <Stack
          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5, mb: 4 }}
        >
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            className="custom-pagination"
          />
        </Stack>
      )}
    </Grid>
  );
}
