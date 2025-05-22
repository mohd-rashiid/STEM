import * as Yup from 'yup';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { useKeyPress } from 'src/hooks/useKeyPress';
import { useResponsive } from 'src/hooks/use-responsive';

import { getSettingsDetails, updateSettingsDetails } from 'src/server/api/settings';

import OspImageUploader from 'src/components/image-upload-new';
import FormProvider, { RHFSwitch, RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function SettingsForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const mdUp = useResponsive('up', 'md');

  const { settingsDetails, loading } = useSelector((state) => ({
    settingsDetails: state.settings.settingsDetails?.settings,
    loading: state.settings.loading,
  }));

  const [webImagePreview, setWebImagePreview] = useState([]);
  const [appImagePreview, setAppImagePreview] = useState([]);

  console.log('settingsDetails', settingsDetails);
  // console.log('appImagePreview', appImagePreview);

  const NewJobSchema = Yup.object().shape({
    contact_details: Yup.object().shape({
      phone: Yup.string()
        .required('Phone required')
        .min(10, 'Phone must be at least 10 characters')
        .max(15, 'Phone must not exceed 15 characters'),
      email: Yup.string().email(),
      whatsapp_number: Yup.string(),
    }),
    social_links: Yup.object().shape({
      whatsapp: Yup.number(),
      whatsapp_chanel: Yup.string(),
      instagram: Yup.string(),
      facebook: Yup.string(),
      linkedIn: Yup.string(),
      x: Yup.string(),
    }),
    defaultCurrency: Yup.string(),
    defaultCurrencySymbol: Yup.string(),
    tax_percentage: Yup.number(),
    discount_text: Yup.string(),

    exam_introduction: Yup.string(),
    question_limit: Yup.number(),
    instagram_token: Yup.string(),
    banner: Yup.object().shape({
      show_banner: Yup.bool(),
      banner_text: Yup.string(),
      date: Yup.date(),
    }),
    academy_course_discount: Yup.object().shape({
      is_site_wide_discount: Yup.bool(),
      site_wide_discount_percentage: Yup.string(),
    }),
  });

  const formattedDate = settingsDetails?.banner?.date
    ? moment(settingsDetails?.banner?.date).format('YYYY-MM-DD')
    : '';

  const defaultValues = useMemo(
    () => ({
      contact_details: {
        phone: settingsDetails?.contact_details?.phone,
        email: settingsDetails?.contact_details?.email,
        whatsapp_number: settingsDetails?.contact_details?.whatsapp_number,
      },
      social_links: {
        whatsapp: settingsDetails?.social_links?.whatsapp,
        
        instagram: settingsDetails?.social_links?.instagram,
        facebook: settingsDetails?.social_links?.facebook,
        linkedIn: settingsDetails?.social_links?.linkedIn,
        x: settingsDetails?.social_links?.x,
        whatsapp_chanel: settingsDetails?.social_links?.whatsapp_chanel,
        telegram: settingsDetails?.social_links?.telegram,
        youtube: settingsDetails?.social_links?.youtube,
      },
      defaultCurrency: settingsDetails?.defaultCurrency,
      defaultCurrencySymbol: settingsDetails?.defaultCurrencySymbol,
      tax_percentage: settingsDetails?.tax_percentage,
      discount_text: settingsDetails?.discount_text || '',
      exam_introduction: settingsDetails?.exam_introduction,
      question_limit: settingsDetails?.question_limit,
      instagram_token: settingsDetails?.instagram_token,
      banner: {
        show_banner: settingsDetails?.banner?.show_banner,
        banner_text: settingsDetails?.banner?.banner_text,
        date: formattedDate,
      },

      // In the academy_course_discount default values
      academy_course_discount: {
        is_site_wide_discount:
          settingsDetails?.academy_course_discount?.is_site_wide_discount ?? false,
        site_wide_discount_percentage:
          settingsDetails?.academy_course_discount?.site_wide_discount_percentage || 0,
      },
    }),
    [settingsDetails, formattedDate]
  );

  const methods = useForm({
    resolver: yupResolver(NewJobSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (settingsDetails) {
      reset(defaultValues);

      // Set web banner preview
      if (settingsDetails.web_popup_banner) {
        setWebImagePreview([
          {
            url: settingsDetails.web_popup_banner.url,
            public_id: settingsDetails.web_popup_banner.public_id,
          },
        ]);
      }

      // Set app banner preview
      if (settingsDetails.app_popup_banner) {
        setAppImagePreview([
          {
            url: settingsDetails.app_popup_banner.url,
            public_id: settingsDetails.app_popup_banner.public_id,
          },
        ]);
      }
    }
  }, [settingsDetails, defaultValues, reset]);

  useEffect(() => {
    const credentials = {
      dispatch,
    };
    dispatch(getSettingsDetails(credentials));
  }, [dispatch]);

  const onSubmit = handleSubmit(async (data) => {
    const settingsId = settingsDetails?._id;

    const credentials = {
      state: {
        ...data,
        web_popup_banner: webImagePreview[0] || null,
        app_popup_banner: appImagePreview[0] || null,
      },
      settingsId,
      dispatch,
      navigate,
    };
    dispatch(updateSettingsDetails(credentials));
  });

  const [myCombination, setMyCombination] = useState('');
  const [showField, setShowField] = useState(false);

  const onKeyPress = (event) => {
    setMyCombination((prev) => prev + event.key);
  };

  useKeyPress(['Control', 'Shift', 'o', 's', 'p', 'e', 'r', 'b'], onKeyPress);

  useEffect(() => {
    if (myCombination === 'ControlShiftosperb') {
      setShowField(true);
      setMyCombination(''); // Clear the combination to allow re-triggering
    }
  }, [myCombination]);

  const contactDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Contact Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Modify the Contact details in this section
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="contact_details.phone"
                required
                label="Phone"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="contact_details.email"
                required
                label="Email"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="contact_details.whatsapp_number"
                label="Whatsapp Number"
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const socialDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Social Links
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Modify the Social Links if necessary
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                type='number'
                name="social_links.whatsapp"
                label="Whatsapp Number"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.whatsapp_chanel"
                label="Whatsapp Channel"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.instagram"
                label="Instagram"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.facebook"
                label="Facebook"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.linkedIn"
                label="Linkdin"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.x"
                label="Twitter"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.youtube"
                label="Youtube"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="social_links.telegram"
                label="Telegram"
              />
            </Stack>
            {showField && (
              <Stack spacing={1.5}>
                <RHFTextField
                  InputLabelProps={{ shrink: true }}
                  name="instagram_token"
                  label="Instagram Token"
                />
              </Stack>
            )}
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const currencyDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Currency
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Currency Details
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack direction="row" spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="defaultCurrency"
                label="Default Currency"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="defaultCurrencySymbol"
                label="Currency Symbol"
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const eventBannerDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Event Banner
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Event Banner
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1} flexDirection="row" alignItems="center">
              <Typography variant="caption" color="black">
                Show Banner
              </Typography>
              <RHFSwitch name="banner.show_banner" />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="banner.banner_text"
                label="Banner Text"
              />
            </Stack>
            <Stack spacing={1.5} width="50%">
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="banner.date"
                label="Date"
                type="date"
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );
  // const OPTIONS = [
  //   { label: 'Yes', value: true },
  //   { label: 'No', value: false },
  // ];

  const academyDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Academy Course Discount
          </Typography>
          {/* <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Event Banner
          </Typography> */}
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack direction="column" spacing={5} justifyContent="start" sx={{ p: 3 }}>
            <Stack spacing={3} flexDirection="row" alignItems="center">
              <Typography fontSize={12} fontWeight={600} color="text.primary">
                Is site wide discount available?
              </Typography>
              <RHFSwitch name="academy_course_discount.is_site_wide_discount" />
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography fontSize={12} fontWeight={600} color="text.primary" sx={{}}>
                Site Wide Discount Percentage
              </Typography>
              <RHFTextField
                InputLabelProps={{ shrink: true }}
                name="academy_course_discount.site_wide_discount_percentage"
                // label="Site Wide Discount Percentage"
                placeholder="%"
                type="number"
                sx={{ width: '25%' }}
              />
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              <Typography fontSize={12} fontWeight={600} color="text.primary">
                Discount Text
              </Typography>
              <RHFTextField
                name="discount_text"
                fullWidth
                InputLabelProps={{ shrink: true }}
                sx={{ width: '40%' }}
              />
            </Stack>
          </Stack>
          {/* <Stack spacing={1.5} width="50%" sx={{ pb: 3, px: 3 }}>
            <RHFTextField
              InputLabelProps={{ shrink: true }}
              name="site_wide_discount_percentage"
              label="Site Wide Discount Percentage"
              statIcon={<PercentIcon />}
            />
          </Stack> */}
        </Card>
      </Grid>
    </>
  );

  const imageUploadDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Banner Images
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Upload platform-specific banner images
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Banner Images" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography variant="subtitle2">Web Banner</Typography>
              <OspImageUploader
                setImagesPreview={setWebImagePreview}
                imagesPreview={webImagePreview}
                folder="web_banners"
                single
              />
            </Stack>

            <Stack spacing={2}>
              <Typography variant="subtitle2">App Banner</Typography>
              <OspImageUploader
                setImagesPreview={setAppImagePreview}
                imagesPreview={appImagePreview}
                folder="app_banners"
                single
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  // const examDetails = (
  //   <>
  //     {mdUp && (
  //       <Grid md={4}>
  //         <Typography variant="h6" sx={{ mb: 0.5 }}>
  //           Exam
  //         </Typography>
  //         <Typography variant="body2" sx={{ color: 'text.secondary' }}>
  //           Exam Details
  //         </Typography>
  //       </Grid>
  //     )}

  //     <Grid xs={12} md={8}>
  //       <Card>
  //         {!mdUp && <CardHeader title="Details" />}

  //         <Stack direction="column" spacing={3} sx={{ p: 3 }}>
  //           <Stack spacing={1.5} width="100%">
  //             <RHFTextField
  //               InputLabelProps={{ shrink: true }}
  //               name="exam_introduction"
  //               label="Exam Introduction"
  //               multiline={4}
  //             />
  //           </Stack>
  //           <Stack spacing={1.5}>
  //             <RHFTextField
  //               InputLabelProps={{ shrink: true }}
  //               name="question_limit"
  //               label="Questions per page"
  //             />
  //           </Stack>
  //         </Stack>
  //       </Card>
  //     </Grid>
  //   </>
  // );

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <Stack sx={{ width: '100%' }} />
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting || loading}
          sx={{ ml: 2, width: '250px' }}
        >
          Save Changes
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        {contactDetails}
        {socialDetails}
        {currencyDetails}
        {eventBannerDetails}
        {academyDetails}
        {imageUploadDetails} {/* Add new section here */}
        {renderActions}
      </Grid>
    </FormProvider>
  );
}
