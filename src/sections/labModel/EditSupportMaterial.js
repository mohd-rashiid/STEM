import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import React, { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box, Stack, Button, Divider } from '@mui/material';

import { updateSupportMaterialDetails } from 'src/server/api/supportMaterial';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { PdfUploadCustom } from 'src/components/CustomFields/PdfUpload';

function SupportMaterialEditForm({ isUpdateMaterial, setIsUpdateMaterial }) {
  const dispatch = useDispatch();

  const SupportMaterialSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    video_url: Yup.string(),
  });

  const materialUpdateData = isUpdateMaterial?.data;

  const [pdfUploadPreview, setPdfUploadPreview] = useState([]);

  const defaultValues = {
    title: materialUpdateData?.title,
    description: materialUpdateData?.description,
    video_url: materialUpdateData?.video_url,
  };

  useEffect(() => {
    if (materialUpdateData?._id) {
      setPdfUploadPreview(materialUpdateData?.pdf_url || []);
    }
  }, [materialUpdateData]);

  const methods = useForm({
    resolver: yupResolver(SupportMaterialSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleClose = () => {
    setIsUpdateMaterial({
      status: false,
      data: {},
    });
  };

  const onSubmit = handleSubmit(async (data) => {
    const modifiedData = {
      ...data,
      lab_model: materialUpdateData?.lab_model?._id,
      pdf_url: pdfUploadPreview,
    };

    const UpdateCredentials = {
      state: modifiedData,
      supportMaterialId: materialUpdateData?._id,
      dispatch,
      handleClose,
    };
    dispatch(updateSupportMaterialDetails(UpdateCredentials));
  });

  const handleImageUp = (image) => {
    setPdfUploadPreview(image);
  };

  const isUpdateData = !!materialUpdateData?._id;
  const updateMaterialWhenFileChange = (newFileId, type, newImageObj) => {
    if (type === 'remove') {
      const newFile = pdfUploadPreview?.filter((i) => i?.public_id !== newFileId);
      if (newFileId) {
        const credential = {
          state: {
            ...materialUpdateData,
            lab_model: materialUpdateData?.lab_model?._id,
            pdf_url: newFile?.length > 0 ? newFile : [],
          },
          supportMaterialId: materialUpdateData?._id,
          dispatch,
        };
        dispatch(updateSupportMaterialDetails(credential));
      }
    }
  };

  return (
    <div>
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
                    imagesPreview={pdfUploadPreview}
                    title="Upload Pdf"
                    onChangeUpdate={updateMaterialWhenFileChange}
                    isUpdate={isUpdateData}
                    // isMultiple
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
                direction="row"
              >
                {/* <IconButton size="small" color="error" onClick={() => handleRemove(index)}>
                  </IconButton> */}
                <Button
                  size="small"
                  variant="outlined"
                  color="inherit"
                  sx={{ flexShrink: 0 }}
                  type="button"
                  onClick={handleClose}
                >
                  Cancel
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="primary"
                  sx={{ flexShrink: 0 }}
                  type="submit"
                  loading={isSubmitting}
                >
                  Update Support Material
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </FormProvider>
      </Box>
    </div>
  );
}

export default SupportMaterialEditForm;

SupportMaterialEditForm.propTypes = {
  isUpdateMaterial: PropTypes.any,
  setIsUpdateMaterial: PropTypes.any,
};
