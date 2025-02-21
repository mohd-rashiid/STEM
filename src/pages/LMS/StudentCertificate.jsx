import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Card, Stack, TextField, Typography } from '@mui/material';

import { getAllStudentCertificate } from 'src/server/api/student';

import CertificateList from './CertificateList';

export default function StudentCertificateList() {
  const dispatch = useDispatch();
  const { studentCertificates } = useSelector((state) => ({
    studentCertificates: state.student.studentCertificates,
  }));

  const ITEMS_PER_PAGE = 8;
  // eslint-disable-next-line no-unsafe-optional-chaining
  const certificateTotal = Math.ceil(studentCertificates?.total / 12);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [pageCertificate, setPageCertificate] = useState(1);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  useEffect(() => {
    dispatch(getAllStudentCertificate({ search, page, limit: ITEMS_PER_PAGE }));
  }, [dispatch, page, search]);

  return (
    <Stack container spacing={3} mb={5}>
      <Card sx={{ p: 3 }}>
        <TextField
          sx={{
            width: '50%',
            borderRadius: 1,
            '& input': { py: 1.2 },
            mb: 2,
          }}
          placeholder="Search..."
          variant="outlined"
          size="large"
          value={search}
          onChange={handleSearch}
        />
        {certificateTotal === 0 ? (
          <Stack sx={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <Typography sx={{ color: '#637381', fontSize: '14px', fontWeight: 'bold' }}>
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
    </Stack>
  );
}
