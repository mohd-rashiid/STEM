import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import React, { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack, Button, Divider, Typography } from '@mui/material';

import { createSupportMaterial, getAllSupportMaterial } from 'src/server/api/supportMaterial';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { PdfUploadCustom } from 'src/components/CustomFields/PdfUpload';

import SupportMaterialItem from './supportMaterialItem';

function SupportMaterial({ lab_model }) {
  const dispatch = useDispatch();

  const { supportMaterialList } = useSelector((state) => ({
    supportMaterialList: state.supportMaterial.supportMaterial,
  }));

  const labModelId = lab_model;

  const SupportMaterialSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    video_url: Yup.string(),
  });

  const defaultValues = {
    title: '',
    description: '',
    video_url: '',
    lab_model,
  };

  const methods = useForm({
    resolver: yupResolver(SupportMaterialSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  const onSubmit = handleSubmit(async (data) => {
    const videoUrlArray = [];
    if (data?.video_url) {
      videoUrlArray.push({ url: data.video_url });
    }
    const modifiedData = {
      ...data,
      pdf_url: flagImagePreview,
      video_url: videoUrlArray?.length > 0 ? videoUrlArray : '',
    };

    const CreateCredentials = {
      state: modifiedData,

      dispatch,
      handleClear,
    };
    dispatch(createSupportMaterial(CreateCredentials));
  });

  const [flagImagePreview, setFlagImagePreview] = useState([]);

  const handleImageUp = (image) => {
    setFlagImagePreview(image);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      lab_model: labModelId,
      dispatch,
    };
    dispatch(getAllSupportMaterial(credentials));
  }, [dispatch, labModelId]);

  return (
    <div>
      <Typography sx={{ marginY: '1rem', fontWeight: '600' }}>Support Material</Typography>

      <Stack spacing={2} mb={2}>
        {supportMaterialList?.supportMaterials?.map((material) => (
          <SupportMaterialItem key={material._id} material={material} />
        ))}
      </Stack>

      <Box sx={{ py: 1 }}>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={2.5}>
            <Stack
              alignItems="flex-end"
              p={2}
              py={3}
              borderRadius={2}
              sx={{ backgroundColor: '#f3f3f3bd' }}
            >
              <Stack direction="row" spacing={3} mb={3} lg={3} sx={{ width: '100%' }}>
                <RHFTextField
                  size="small"
                  name="title"
                  label="Title"
                  required
                  InputLabelProps={{ shrink: true }}
                />
                <RHFTextField
                  name="video_url"
                  type="text"
                  placeholder="Youtube Video Id"
                  label="Youtube Video Id"
                  size="small"
                />
              </Stack>

              <Stack direction="row" spacing={3} mb={3} width="100%">
                <RHFTextField
                  size="small"
                  name="description"
                  label="Description"
                  InputLabelProps={{ shrink: true }}
                  multiline
                  rows={4}
                />

                <Stack sx={{ width: '100%' }}>
                  <PdfUploadCustom
                    uploadUrl="/stemxpert"
                    setImagesPreview={handleImageUp}
                    imagesPreview={flagImagePreview}
                    title="Upload Pdf"
                    isMultiple
                    imageSize={4}
                  />
                </Stack>
              </Stack>

              <Stack
                sx={{
                  display: 'flex',
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'end',
                  mt: 2,
                }}
                spacing={2}
              >
                {/* <IconButton size="small" color="error" onClick={() => handleRemove(index)}>
                  </IconButton> */}
                <Button
                  size="small"
                  variant="outlined"
                  color="success"
                  sx={{ flexShrink: 0 }}
                  type="submit"
                  loading={isSubmitting}
                >
                  Add Support Material
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </FormProvider>
      </Box>
    </div>
  );
}

export default SupportMaterial;

SupportMaterial.propTypes = {
  lab_model: PropTypes.any,
};
