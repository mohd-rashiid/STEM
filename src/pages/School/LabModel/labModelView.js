import React from 'react';

import { Box, Container, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import labModelImage from 'src/assets/labModel/labmodel.png';

import CustomBreadcrumbs from 'src/components/custom-breadcrumbs/custom-breadcrumbs';

import SupportMaterials from 'src/sections/labModel/supportMaterials';
import LabModelEquipments from 'src/sections/labModel/labModelEquipments';

function LabModelView() {
  const cardData = [
    {
      title: 'Robotics Kits',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
    {
      title: 'Session 2',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
    {
      title: 'Session 3',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
    {
      title: 'Session 4',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
    {
      title: 'Session 5',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
    {
      title: 'Session 6',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      image: labModelImage,
    },
  ];
  const cardDataMaterials = [
    {
      title: 'Instructions',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'pdf',
    },
    {
      title: 'Instruction video',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'pdf',
    },
    {
      title: 'Tutorial',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'video',
    },
    {
      title: ' Equipments Installation',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'video',
    },
    {
      title: 'Equipments Instructions',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'video',
    },
    {
      title: 'Model Questions',
      description:
        'In today’s net-savvy world it has become common for any business to have a website which they use.',
      icon: 'pdf',
    },
  ];
  return (
    <Container maxWidth="xl">
      <CustomBreadcrumbs
        heading="Lab Model View"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },

          {
            name: 'Lab Model View',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />
      <Box>
        <Typography fontSize={24} fontWeight={700}>
          My Lab Name
        </Typography>
        <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="75%">
          Artificial Intelligence (AI) refers to the development of computer systems that can
          perform tasks that typically require human intelligence. These tasks include learning,
          reasoning, problem-solving, perception, speech recognition, and language understanding,
          among others. AI can be broadly categorized into two types: Narrow AI (or Weak AI) and
          General AI (or Strong AI).
        </Typography>
      </Box>
      <LabModelEquipments labModelData={cardData} />
      <SupportMaterials materialData={cardDataMaterials} />
    </Container>
  );
}

export default LabModelView;
