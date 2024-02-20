import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Tab, Container } from '@mui/material';
import { TabList, TabPanel, TabContext } from '@mui/lab';

import { useResponsive } from 'src/hooks/use-responsive';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllLmsExam } from 'src/server/api/lmsExam';
import { getAllLmsExamCertificate } from 'src/server/api/lmsExamCertificate';
import { getAllStudentExamList, getAllAttendedStudentExam } from 'src/server/api/studentExam';

import DashboardLoading from 'src/components/loading/DashboardLoading';

import ExamList from 'src/sections/lms/exams/exam-list';
import CertificateList from 'src/sections/lms/exams/certificate-list';
import RegisteredExamList from 'src/sections/lms/exams/registered-exam-list';

function AcademyExams() {
  const dispatch = useDispatch();
  const params = useParams();
  const location = useLocation();

  console.log(params);
  console.log(location);

  const { exams, studentExam, loading, certificates, attendedStudentExams, certificateLoading } =
    useSelector((state) => ({
      exams: state.lmsExam.exams,
      studentExam: state.studentExam.studentExams,
      loading: state.lmsExam.loading,
      certificates: state.lmsExamCertificate.certificates,
      certificateLoading: state.lmsExamCertificate.loading,
      attendedStudentExams: state.studentExam.attendedStudentExams,
    }));

  const mobile = useResponsive('down', 'md');

  const [value, setValue] = useState(params?.state?.examId || '1');
  const [pageCertificate, setPageCertificate] = useState(1);

  const total = certificates?.total;
  // const totalCertificatePages = Math.ceil(total / 9);

  useEffect(() => {
    if (params?.state) {
      setValue(params?.state?.examId || '0');
    }
  }, [params?.state]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      dispatch,
    };

    const credentials2 = {
      page: 1,
      search: '',
      limit: 10,
      sort: 'pending',
      dispatch,
    };
    if (value === '0') {
      dispatch(getAllStudentExamList(credentials2));
    } else {
      dispatch(getAllLmsExam(credentials));
    }
  }, [dispatch, value]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      dispatch,
    };
    dispatch(getAllAttendedStudentExam(credentials));
  }, [dispatch]);

  useEffect(() => {
    const credentials = {
      page: pageCertificate,
      search: '',
      limit: total || 9,
      dispatch,
    };
    dispatch(getAllLmsExamCertificate(credentials));
  }, [dispatch, pageCertificate, total]);

  // const certificateData = [
  //   {
  //     _id: 1,
  //     title: 'Electronics  Certificate',
  //     description: 'present to you',
  //   },
  //   {
  //     _id: 2,
  //     title: 'Robotics Certificate',
  //     description: 'present to you',
  //   },
  //   {
  //     _id: 3,
  //     title: 'STEM Certificate',
  //     description: 'present to you',
  //   },
  //   {
  //     _id: 4,
  //     title: 'Electronics Certificate',
  //     description: 'present to you',
  //   },
  //   {
  //     _id: 5,
  //     title: 'Robotics Certificate',
  //     description: 'present to you',
  //   },
  //   {
  //     _id: 6,
  //     title: 'STEM Certificate',
  //     description: 'present to you',
  //   },
  // ];
  console.log(studentExam);

  const modifiedStudentExam = {
    exams: studentExam?.studentExams,
  };

  return (
    <Container maxWidth="xl">
      <MetaHelmet title="Exams" />
      <Box sx={{ width: '100%', mt: mobile ? 10 : 3, typography: 'body1' }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example">
              <Tab label="Registered Exams" value="0" />
              <Tab label="All Exams" value="1" />
              <Tab label="Certificates" value="2" />
            </TabList>
          </Box>
          <TabPanel value="0" sx={{ px: 0 }}>
            {loading ? (
              <DashboardLoading />
            ) : (
              <RegisteredExamList
                materialData={modifiedStudentExam}
                attendedExams={attendedStudentExams}
              />
            )}
          </TabPanel>

          <TabPanel value="1" sx={{ px: 0 }}>
            {loading ? (
              <DashboardLoading />
            ) : (
              <ExamList materialData={exams} attendedExams={attendedStudentExams} />
            )}
          </TabPanel>

          <TabPanel value="2" sx={{ px: 0 }}>
            {certificateLoading ? (
              <DashboardLoading />
            ) : (
              <>
                <CertificateList
                  materialData={certificates}
                  page={pageCertificate}
                  setPage={setPageCertificate}
                  total={total}
                />
                {/* <Pagination
                  // eslint-disable-next-line no-shadow
                  onChange={(e, value) => setPageCertificate(value)}
                  count={totalCertificatePages}
                  defaultValue={pageCertificate}
                  sx={{
                    mt: 8,
                    [`& .${paginationClasses.ul}`]: {
                      justifyContent: 'center',
                    },
                  }}
                /> */}
              </>
            )}
          </TabPanel>
        </TabContext>
      </Box>
    </Container>
  );
}

export default AcademyExams;
