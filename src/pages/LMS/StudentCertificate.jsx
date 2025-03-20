import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Card, Stack, TextField, Typography, Pagination } from '@mui/material';

import { getAllStudentCertificate } from 'src/server/api/student';

// import DashboardLoading from 'src/components/loading/DashboardLoading';

import noitemImg from 'src/assets/other/no_resourses.png';

import Image from 'src/components/image';

import CertificateList from './CertificateList';

export default function StudentCertificateList() {
  const dispatch = useDispatch();
  const { studentCertificates } = useSelector((state) => ({
    studentCertificates: state.student.studentCertificates,
    loading: state.student.loading,
  }));

  const ITEMS_PER_PAGE = 8;
  const certificateTotal = Math.ceil((studentCertificates?.total || 0) / ITEMS_PER_PAGE);
  const total = studentCertificates?.total || 0;
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageCertificate, setPageCertificate] = useState(1);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    dispatch(getAllStudentCertificate({ search, page, limit: ITEMS_PER_PAGE }));
  }, [dispatch, page, search]);

  return (
    <Stack spacing={3} mb={5}>
      <Card sx={{ p: 3, backgroundColor: '#F5F5F5' }}>
        <TextField
          sx={{
            width: '50%',
            borderRadius: 1,
            '& input': { py: 1.2 },
            mb: 2,
          }}
          placeholder="Search..."
          variant="outlined"
          value={search}
          onChange={handleSearch}
        />
        {total === 0 ? (
          <Stack sx={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <Image alt="no resource img" src={noitemImg} sx={{ width: '150px', height: '236px' }} />
            <Typography sx={{ color: '#637381', fontSize: '14px' }}>
              No certificates available
            </Typography>
          </Stack>
        ) : (
          <CertificateList
            materialData={studentCertificates}
            page={pageCertificate}
            setPage={setPageCertificate}
            total={certificateTotal}
          />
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
    </Stack>
  );
}
