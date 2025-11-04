import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useTheme } from '@emotion/react';
import { useMemo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { Tab, Tabs, alpha, Stack, Container } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  createOtherProduct,
  getOtherProductDetails,
  updateOtherProductDetails,
} from 'src/server/api/otherProduct';

import FormProvider from 'src/components/hook-form';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs/custom-breadcrumbs';

import BannersSection from 'src/sections/otherProducts/BannersSection';
import SectionDetails from 'src/sections/otherProducts/SectionsDetails';
import FormDataSection from 'src/sections/otherProducts/FormDataSection';
import BasicDetailsSection from 'src/sections/otherProducts/BasicDetailsSection';
import CTADetails from 'src/sections/otherProducts/CTADetails';

// ----------------------------------------------------------------------

export default function CreateOtherProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const params = useParams();

  const { otherProductDetails, loading } = useSelector((state) => ({
    otherProductDetails: state.otherProducts.otherProductDetails,
    loading: state.otherProducts.updateLoading,
  }));

  const [selectedCategory, setSelectedCategory] = useState('OTHER');
  const [formFieldData, setFormFieldData] = useState([]);
  const [webBannerPreview, setWebBannerPreview] = useState([]);
  const [appBannerPreview, setAppBannerPreview] = useState([]);
  const [webSectionImagePreview, setWebSectionImagePreview] = useState([]);
  const [appSectionImagePreview, setAppSectionImagePreview] = useState([]);

  const [appCTAImagePreview, setAppCTAImagePreview] = useState([]);
  const [webCTAImagePreview, setWebCTAImagePreview] = useState();

  console.log(webCTAImagePreview);

  const [activeTab, setActiveTab] = useState('basicDetail');

  const handleSetselectedCategory = (category) => {
    setSelectedCategory(category);
  };

  const handleTabChange = (e, newValue) => {
    setActiveTab(newValue);
  };

  const TABS = [
    { value: 'basicDetail', label: 'Basic Details' },
    { value: 'formData', label: 'Form Data' },
    { value: 'banners', label: 'Banners' },
    { value: 'sections', label: 'Sections' },
    { value: 'cta', label: 'CTA' },
  ];

  const validateBasePrice = (value, context) => {
    const { price } = context.parent;
    return value <= price;
  };

  const validatePrice = (value, context) => {
    const { base_price } = context.parent;
    return value >= base_price;
  };

  const validateOfferPrice = (value, context) => {
    const { base_price, price } = context.parent;
    return value >= base_price && value <= price;
  };

  const otherProductSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    category: Yup.string(),
    is_show_title: Yup.boolean(),
    cta_action_web: Yup.object().shape({
      link: Yup.string(),
      public_id: Yup.string(),
      url: Yup.string(),
    }),

    cta_action_mobile: Yup.object().shape({
      link: Yup.string(),
      public_id: Yup.string(),
      url: Yup.string(),
    }),
    base_price: Yup.number()
      .required('Base Price is required')
      .test(
        'is-less-than-or-equal-to-price',
        'Base Price must be less than or equal to Price',
        validateBasePrice
      ),
    price: Yup.number()
      .required('Price is required')
      .test(
        'is-greater-than-or-equal-to-base-price',
        'Price must be greater than or equal to Base Price',
        validatePrice
      ),
    offer_price: Yup.number()
      .required('Offer Price is required')
      .test(
        'is-between-base-price-and-price',
        'Offer Price must be between Base Price and Price',
        validateOfferPrice
      ),

    // partner_commission_amount: Yup.number(),
    // partner_commission_percentage: Yup.number(),
    is_payment_required: Yup.boolean(),
  });

  const defaultValues = useMemo(() => {
    if (otherProductDetails?._id) {
      return {
        title: otherProductDetails?.title,
        description: otherProductDetails?.description,
        base_price: otherProductDetails?.base_price,
        price: otherProductDetails?.price,
        offer_price: otherProductDetails?.offer_price,
        cta_action_mobile: {
          link: otherProductDetails?.cta_action_mobile?.link,
        },
        cta_action_web: { link: otherProductDetails?.cta_action_web?.link },

        is_payment_required: otherProductDetails?.is_payment_required,
      };
    }
    return {
      title: '',
      description: '',
      base_price: 0,
      price: 0,
      offer_price: 0,
      is_show_title: true,
      cta_action_web: {
        link: '',
      },
      cta_action_mobile: {
        link: '',
      },
      // partner_commission_amount: 0,
      // partner_commission_percentage: 0,
      is_payment_required: false,
    };
  }, [otherProductDetails]);

  useEffect(() => {
    if (otherProductDetails?._id) {
      setSelectedCategory(otherProductDetails?.category);
      setFormFieldData(otherProductDetails?.form_data_fields);
      setWebBannerPreview(otherProductDetails?.web_banner_images);
      setAppBannerPreview(otherProductDetails?.app_banner_images);
      setWebSectionImagePreview(otherProductDetails?.web_section_images);
      setAppSectionImagePreview(otherProductDetails?.app_section_images);
      setAppCTAImagePreview(
        otherProductDetails?.cta_action_mobile?.url && [
          {
            public_id:
              otherProductDetails.cta_action_mobile.public_id &&
              otherProductDetails.cta_action_mobile.public_id,
            url:
              otherProductDetails.cta_action_mobile.url &&
              otherProductDetails.cta_action_mobile.url,
          },
        ]
      );

      setWebCTAImagePreview(
        otherProductDetails?.cta_action_web?.url && [
          {
            public_id:
              otherProductDetails.cta_action_web.image?.public_id &&
              otherProductDetails.cta_action_web.image?.public_id,
            url:
              otherProductDetails.cta_action_web.image?.url &&
              otherProductDetails.cta_action_web.image?.url,
          },
        ]
      );
    }
  }, [otherProductDetails]);

  const methods = useForm({
    resolver: yupResolver(otherProductSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    setValue,

    formState: { errors },
  } = methods;
  console.log('errors>>>>>>>>>.', errors);
  const isPaymentRequired = watch('is_payment_required');

  useEffect(() => {
    if (otherProductDetails?._id) {
      reset(defaultValues);
    }
  }, [otherProductDetails, defaultValues, reset]);

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        otherProductId: params?.id,
        dispatch,
      };
      dispatch(getOtherProductDetails(credentials));
    }
  }, [dispatch, params?.id]);

  const onSubmit = handleSubmit(async (data) => {
    console.log('data =>', data);

    const filteredFormData = formFieldData?.map((item) => ({
      is_default_field: item?.is_default_field,
      default_field: item?.default_field,
      custom_field: item?.custom_field?.value || item?.custom_field?._id,
      is_required: item?.is_required,
    }));
    const credentials = {
      state: {
        ...data,
        base_price: isPaymentRequired ? data?.base_price : 0,
        price: isPaymentRequired ? data?.price : 0,
        offer_price: isPaymentRequired ? data?.offer_price : 0,
        category: selectedCategory,
        app_banner_images: appBannerPreview,
        web_banner_images: webBannerPreview,
        app_section_images: appSectionImagePreview,
        web_section_images: webSectionImagePreview,
        form_data_fields: filteredFormData,
        cta_action_web: {
          public_id: (webCTAImagePreview?.[0] && webCTAImagePreview[0]?.public_id) || '',
          url: (webCTAImagePreview?.[0] && webCTAImagePreview[0]?.url) || '',
          link: data?.cta_action_web?.link,
        },
        cta_action_mobile: {
          public_id: (appCTAImagePreview?.[0] && appCTAImagePreview[0]?.public_id) || '',
          url: (appCTAImagePreview?.[0] && appCTAImagePreview[0]?.url) || '',
          link: data?.cta_action_mobile?.link,
        },
      },
      dispatch,
    };
    if (otherProductDetails?._id) {
      dispatch(
        updateOtherProductDetails({ ...credentials, otherProductId: otherProductDetails?._id })
      );
    } else {
      console.log('credentials', credentials);

      dispatch(createOtherProduct({ ...credentials, navigate }));
    }
  });

  const updateProductWhenImageChange = (newImageId, type) => {
    if (type === 'remove') {
      const filteredFormData = formFieldData?.map((item) => ({
        is_default_field: item?.is_default_field,
        default_field: item?.default_field,
        custom_field: item?.custom_field?.value || item?.custom_field?._id,
        is_required: item?.is_required,
      }));
      const updatedAppBannerImage = appBannerPreview?.filter((i) => i?.public_id !== newImageId);
      const updatedWebBannerImage = webBannerPreview?.filter((i) => i?.public_id !== newImageId);
      const updatedAppSectionImage = appSectionImagePreview?.filter(
        (i) => i?.public_id !== newImageId
      );
      const updatedWebSectionImage = webSectionImagePreview?.filter(
        (i) => i?.public_id !== newImageId
      );
      const credentials = {
        state: {
          ...otherProductDetails,
          category: selectedCategory,
          app_banner_images: updatedAppBannerImage || [],
          web_banner_images: updatedWebBannerImage || [],
          app_section_images: updatedAppSectionImage || [],
          web_section_images: updatedWebSectionImage || [],
          form_data_fields: filteredFormData,
        },
        dispatch,
      };
      dispatch(
        updateOtherProductDetails({ ...credentials, otherProductId: otherProductDetails?._id })
      );
    }
  };

  const updateOtherProduct = (updatedFormFieldData) => {
    const filteredFormData = updatedFormFieldData?.map((item) => ({
      is_default_field: item?.is_default_field,
      default_field: item?.default_field,
      custom_field: item?.custom_field?.value || item?.custom_field?._id,
      is_required: item?.is_required,
    }));
    const credentials = {
      state: {
        ...otherProductDetails,
        category: selectedCategory,
        app_banner_images: appBannerPreview || [],
        web_banner_images: webBannerPreview || [],
        app_section_images: appSectionImagePreview || [],
        web_section_images: webSectionImagePreview || [],
        form_data_fields: filteredFormData,
        cta_action_web: {
          image: webCTAImagePreview[0],
          link: otherProductDetails?.cta_action_web?.link,
        },
        cta_action_mobile: {
          image: appCTAImagePreview[0],
          link: otherProductDetails?.cta_action_mobile?.link,
        },
      },
      dispatch,
    };
    dispatch(
      updateOtherProductDetails({ ...credentials, otherProductId: otherProductDetails?._id })
    );
  };

  console.log(appCTAImagePreview);

  return (
    <>
      <MetaHelmet title="Other Products" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading="Other Products"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Other Products', href: paths.dashboard.other_product },
            { name: otherProductDetails?._id ? 'Update Other Products' : 'Create Other Products' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />
        <Stack position="relative">
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            }}
          >
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
            ))}
          </Tabs>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack direction="row" justifyContent="end" position="absolute" top={0} right={0}>
              <LoadingButton
                loading={loading}
                type="submit"
                size="small"
                variant="contained"
                color="success"
              >
                {otherProductDetails?._id ? 'Save' : 'Create'}
              </LoadingButton>
            </Stack>
            <Stack my={3}>
              {activeTab === 'basicDetail' && (
                <BasicDetailsSection
                  isPaymentRequired={isPaymentRequired}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={handleSetselectedCategory}
                  watch={watch}
                  setValue={setValue}
                />
              )}
              {activeTab === 'formData' && (
                <FormDataSection
                  formFieldData={formFieldData}
                  setFormFieldData={setFormFieldData}
                  updateOtherProduct={updateOtherProduct}
                  isUpdate={otherProductDetails._id}
                />
              )}
              {activeTab === 'banners' && (
                <BannersSection
                  webImagePreview={webBannerPreview}
                  setWebImagePreview={setWebBannerPreview}
                  appImagePreview={appBannerPreview}
                  setAppImagePreview={setAppBannerPreview}
                  updateProductWhenImageChange={updateProductWhenImageChange}
                  isUpdate={otherProductDetails?._id}
                />
              )}
              {activeTab === 'sections' && (
                <SectionDetails
                  webImagePreview={webSectionImagePreview}
                  setWebImagePreview={setWebSectionImagePreview}
                  appImagePreview={appSectionImagePreview}
                  setAppImagePreview={setAppSectionImagePreview}
                  updateProductWhenImageChange={updateProductWhenImageChange}
                  isUpdate={otherProductDetails?._id}
                />
              )}
              {activeTab === 'cta' && (
                <CTADetails
                  webImagePreview={webCTAImagePreview}
                  setWebImagePreview={setWebCTAImagePreview}
                  appImagePreview={appCTAImagePreview}
                  setAppImagePreview={setAppCTAImagePreview}
                  updateProductWhenImageChange={updateProductWhenImageChange}
                  isUpdate={otherProductDetails?._id}
                />
              )}
              <Stack direction="row" justifyContent="end">
                <LoadingButton
                  loading={loading}
                  sx={{ marginTop: '13px' }}
                  type="submit"
                  size="small"
                  variant="contained"
                  color="success"
                >
                  {otherProductDetails?._id ? 'Save' : 'Create'}
                </LoadingButton>
              </Stack>
            </Stack>
          </FormProvider>
        </Stack>
      </Container>
    </>
  );
}
