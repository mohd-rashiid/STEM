import React, { useState } from 'react';

import { Box, Tab, Container } from '@mui/material';
import { TabList, TabPanel, TabContext } from '@mui/lab';

import { useResponsive } from 'src/hooks/use-responsive';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import ExamList from 'src/sections/lms/exams/exam-list';
import CertificateList from 'src/sections/lms/exams/certificate-list';

function AcademyExams() {
  // const {  } = useSelector((state) => ({
  // supportMaterial: state.supportMaterial.supportMaterial,
  // }));
  const mobile = useResponsive('down', 'md');

  const [value, setValue] = useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const supportMaterial = [
    {
      _id: 1,
      isCompleted: true,
      title: 'Electronics and Mechanical Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
    {
      _id: 2,
      title: 'Robotics Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
    {
      _id: 3,
      title: 'STEM Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
    {
      _id: 4,
      title: 'Electronics and Mechanical Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
    {
      _id: 5,
      title: 'Robotics Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
    {
      _id: 6,
      title: 'STEM Exam',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
    },
  ];
  const certificateData = [
    {
      _id: 1,
      title: 'Electronics  Certificate',
      description: 'present to you',
    },
    {
      _id: 2,
      title: 'Robotics Certificate',
      description: 'present to you',
    },
    {
      _id: 3,
      title: 'STEM Certificate',
      description: 'present to you',
    },
    {
      _id: 4,
      title: 'Electronics Certificate',
      description: 'present to you',
    },
    {
      _id: 5,
      title: 'Robotics Certificate',
      description: 'present to you',
    },
    {
      _id: 6,
      title: 'STEM Certificate',
      description: 'present to you',
    },
  ];

  return (
    <Container maxWidth="xl">
      <MetaHelmet title="Exams" />
      <Box sx={{ width: '100%', mt: mobile ? 10 : 3, typography: 'body1' }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example">
              <Tab label="All Exams" value="1" />
              <Tab label="Certificates" value="2" />
            </TabList>
          </Box>
          <TabPanel value="1" sx={{ px: 0 }}>
            <ExamList materialData={supportMaterial} />
          </TabPanel>

          <TabPanel value="2" sx={{ px: 0 }}>
            <CertificateList materialData={certificateData} />
          </TabPanel>
        </TabContext>
      </Box>
    </Container>
  );
}

export default AcademyExams;
