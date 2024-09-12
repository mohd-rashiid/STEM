import * as Yup from 'yup';
import React, { useState } from 'react';
import { useTheme } from '@emotion/react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider } from 'react-hook-form';

import { LoadingButton } from '@mui/lab';
import { alpha } from '@mui/material/styles';
import { Tab, Tabs, Card, Stack, Container } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import BannersSection from 'src/sections/otherProducts/BannersSection';
import SectionsSection from 'src/sections/otherProducts/SectionsSection';
import FormDataSection from 'src/sections/otherProducts/FormDataSection';
import BasicDetailsSection from 'src/sections/otherProducts/BasicDetailsSection';

// Validation schema using Yup
const BasicDetailsSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  price: Yup.number().when('paymentRequired', {
    is: true,
    then: Yup.number().required('Price is required'),
    otherwise: Yup.number(),
  }),
  offerPrice: Yup.number().when('paymentRequired', {
    is: true,
    then: Yup.number().required('Offer Price is required'),
    otherwise: Yup.number(),
  }),
  partnerCommission: Yup.number().when('paymentRequired', {
    is: true,
    then: Yup.number().required('Partner Commission is required'),
    otherwise: Yup.number(),
  }),
  paymentRequired: Yup.boolean(),
});

export default function CreateOtherProduct() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('basicDetail');

  // Tabs data
  const TABS = [
    { value: 'basicDetail', label: 'Basic Details' },
    { value: 'formData', label: 'Form Data' },
    { value: 'banners', label: 'Banners' },
    { value: 'sections', label: 'Sections' },
  ];

  const methods = useForm({
    resolver: yupResolver(BasicDetailsSchema),
    defaultValues: {
      title: '',
      description: '',
      price: '',
      offerPrice: '',
      partnerCommission: '',
      paymentRequired: false,
    },
  });

  const {
    handleSubmit,
    watch,
    control,
    formState: { isSubmitting },
  } = methods;

  const handleTabChange = (e, newValue) => {
    setActiveTab(newValue);
  };

  const onSubmit = async (data) => {
    try {
      console.log('Form data:', data);
      // Handle form submission here, e.g., dispatch an action or make an API call
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <>
      <MetaHelmet title="Other Products" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading="Create Other Products"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Other Products' },
            { name: 'Create Other Product' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <FormProvider {...methods}>
          <Card>
            <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
              {/* Tabs for different sections */}
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                sx={{
                  px: 2.5,
                  boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
                }}
              >
                {TABS.map((tab) => (
                  <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
                ))}
              </Tabs>

              {/* Top Save button */}
              <Stack
                spacing={2}
                display="flex"
                alignItems="center"
                flexDirection="row"
                position="absolute"
                top={20}
                right={30}
              >
                <LoadingButton
                  sx={{
                    backgroundColor: '',
                    color: 'white',
                    padding: '5px 20px',
                  }}
                  size="small"
                  type="submit"
                  variant="contained"
                  color="success"
                  autoFocus
                  onClick={handleSubmit(onSubmit)} 
                  disabled={isSubmitting}
                >
                  Save
                </LoadingButton>
              </Stack>
            </Stack>

            <Stack sx={{ padding: '20px' }}>
              {activeTab === 'basicDetail' && (
                <BasicDetailsSection control={control} watch={watch} />
              )}
              {activeTab === 'formData' && <FormDataSection />}
              {activeTab === 'banners' && <BannersSection />}
              {activeTab === 'sections' && <SectionsSection />}
            </Stack>

            {/* Bottom Save button */}
            <Stack
              spacing={2}
              display="flex"
              alignItems="center"
              flexDirection="row"
              position="absolute"
              bottom={10}      
              right={30}       
            >
              <LoadingButton
                sx={{
                  backgroundColor: '',
                  color: 'white',
                  padding: '5px 20px',
                }}
                size="small"
                type="submit"
                variant="contained"
                color="success"
                autoFocus
                onClick={handleSubmit(onSubmit)} 
                disabled={isSubmitting}
              >
                Save
              </LoadingButton>
            </Stack>
          </Card>
        </FormProvider>
      </Container>
    </>
  );
}
