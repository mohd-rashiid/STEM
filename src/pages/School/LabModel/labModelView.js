// eslint-disable-next-line import/no-extraneous-dependencies
import parse from 'html-react-parser';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, CardMedia, Container, Typography } from '@mui/material';

import labModel from 'src/assets/labModel/course.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getLabModelDetails } from 'src/server/api/labModel';
import { getAllSupportMaterial } from 'src/server/api/supportMaterial';

import SupportMaterials from 'src/sections/labModel/supportMaterials';
import LabModelEquipments from 'src/sections/labModel/labModelEquipments';

function LabModelView() {
  const dispatch = useDispatch();

  const { schoolUserProfile, LabModelDetails, supportMaterial } = useSelector((state) => ({
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    LabModelDetails: state.labModel.LabModelDetails,
    supportMaterial: state.supportMaterial.supportMaterial,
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

  useEffect(() => {
    if (schoolUserProfile && schoolUserProfile?.school) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        labModelId: schoolUserProfile?.school?.lab_model?._id,
        dispatch,
      };
      dispatch(getAllSupportMaterial(credentials));
    }
  }, [dispatch, schoolUserProfile]);

  return (
    <Container maxWidth="xl">
      <MetaHelmet title="Lab Model" />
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
            {LabModelDetails?.description ? parse(LabModelDetails?.description) : null}
          </Typography>
        </Typography>
        <CardMedia
          component="img"
          src={labModel}
          sx={{ height: '180px', width: '200px', borderRadius: '8px' }}
        />
      </Box>
      <LabModelEquipments labModelData={LabModelDetails?.equipment_list} />
      <SupportMaterials materialData={supportMaterial} />
    </Container>
  );
}

export default LabModelView;
