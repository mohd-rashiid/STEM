import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useTheme } from '@emotion/react';

import { Stack } from '@mui/joy';
import InfoIcon from '@mui/icons-material/Info';
import { Tab, Tabs, alpha, Paper, Typography } from '@mui/material';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

BannersSection.propTypes = {
  webImagePreview: PropTypes.any,
  setWebImagePreview: PropTypes.any,
  appImagePreview: PropTypes.any,
  setAppImagePreview: PropTypes.any,
  updateProductWhenImageChange: PropTypes.any,
  isUpdate: PropTypes.any,
};

export default function BannersSection({
  webImagePreview,
  setWebImagePreview,
  appImagePreview,
  setAppImagePreview,
  updateProductWhenImageChange,
  isUpdate,
}) {
  const theme = useTheme();
  const [bannerTab, setBannerTab] = useState('web');

  const handleTabChange = (e, newValue) => {
    setBannerTab(newValue);
  };

  const BANNERTABS = [
    { value: 'web', label: 'Web' },
    { value: 'mobile', label: 'Mobile' },
  ];

  return (
    <Stack mx={5}>
      <Tabs
        value={bannerTab}
        onChange={handleTabChange}
        sx={{
          boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
        }}
      >
        {BANNERTABS.map((tab) => (
          <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
        ))}
      </Tabs>
      <Stack direction="row" spacing={1} alignItems="center" my={2}>
        <InfoIcon fontSize="small" sx={{ color: '#009C85' }} />
        <Typography variant="body2">Hold and drag images to reorder</Typography>
      </Stack>
      <Paper sx={{ backgroundColor: '#F4F6F8', p: 3 }}>
        {bannerTab === 'web' ? (
          <FileUploadCustom
            uploadUrl="stemxpert"
            setImagesPreview={setWebImagePreview}
            imagesPreview={webImagePreview}
            title="Upload Image"
            isMultiple
            isNoPreview
            type="banner"
            imageSize={4}
            onChangeUpdate={updateProductWhenImageChange}
            isUpdate={isUpdate}
          />
        ) : (
          <FileUploadCustom
            uploadUrl="stemxpert"
            setImagesPreview={setAppImagePreview}
            imagesPreview={appImagePreview}
            title="Upload Image"
            isMultiple
            isNoPreview
            type="banner"
            bannerTab={bannerTab}
            imageSize={4}
            onChangeUpdate={updateProductWhenImageChange}
            isUpdate={isUpdate}
          />
        )}
      </Paper>
    </Stack>
  );
}
