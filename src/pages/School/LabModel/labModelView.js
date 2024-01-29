import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, CardMedia, Container, Typography } from '@mui/material';

import labModel from 'src/assets/labModel/course.png';
import labModelImage from 'src/assets/labModel/labmodel.png';
import { getLabModelDetails } from 'src/server/api/labModel';

import SupportMaterials from 'src/sections/labModel/supportMaterials';
import LabModelEquipments from 'src/sections/labModel/labModelEquipments';

function LabModelView() {
  const dispatch = useDispatch();

  const { schoolUserProfile, LabModelDetails } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    LabModelDetails: state.labModel.LabModelDetails,
  }));

  useEffect(() => {
    if (schoolUserProfile && schoolUserProfile?.school) {
      const credentials = {
        labModelId: schoolUserProfile?.school?.lab_model?._id,
        dispatch,
      };
      dispatch(getLabModelDetails(credentials));
    }
  }, [dispatch, schoolUserProfile]);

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
      {/* <CustomBreadcrumbs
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
      /> */}
      <Box display="flex" justifyContent="space-between">
        <Typography fontSize={24} fontWeight={700}>
          {LabModelDetails?.title}
          <Typography fontSize={15} fontWeight={400} color="#637381" pt="8px" width="75%">
            {LabModelDetails?.description}
          </Typography>
        </Typography>
        <CardMedia
          component="img"
          src={labModel}
          sx={{ height: '180px', width: '200px', borderRadius: '8px' }}
        />
      </Box>
      <LabModelEquipments labModelData={cardData} />
      <SupportMaterials materialData={cardDataMaterials} />
    </Container>
  );
}

export default LabModelView;
