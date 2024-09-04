import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
import { Grid, Stack, Typography } from '@mui/material';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

export default function OtherProductForm({ formFieldss, offerAmount }) {
  console.log('form fields', formFieldss);

  const formFields = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'grade', label: 'Grade', type: 'text', required: true },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'country', label: 'Country', type: 'text', required: true },
    { name: 'state', label: 'State', type: 'text', required: true },
    { name: 'district', label: 'District', type: 'text', required: true },
    { name: 'otherCountry', label: 'Other Country', type: 'text', required: false },
    { name: 'otherState', label: 'Other State', type: 'text', required: false },
    { name: 'otherDistrict', label: 'Other District', type: 'text', required: false },
    { name: 'customfield', label: 'Custom Field', type: 'text', required: false },
  ];

  // Create the validation schema based on the form fields
  const validationSchema = formFields.reduce((schema, field) => {
    schema[field.name] = field.required
      ? Yup.string().required(`${field.label} is required`)
      : Yup.string();
    return schema;
  }, {});

  const RegisterSchema = Yup.object().shape(validationSchema);

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues: formFields.reduce((values, field) => {
      values[field.name] = '';
      return values;
    }, {}),
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  const onSubmit = async (data) => {
    try {
      console.log('Form Data:', data);
      // Submit the form data to the backend
      // await dispatch(yourSubmitAction(data));
      reset();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Stack
      spacing={3}
      sx={{
        maxWidth: 600,
        margin: 'auto',
        marginTop: '20px',
        marginBottom: '20px',
        padding: 3,
        backgroundColor: 'white',
        borderRadius: 2,
        boxShadow: 3,
        marginLeft: { xs: 2, sm: 'auto' },
        marginRight: { xs: 2, sm: 'auto' },
      }}
    >
      <Typography variant="h4" gutterBottom>
        Enter Your Details to Register
      </Typography>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2.5}>
          {formFieldss.map((field) => (
            <Grid item xs={12} sm={6} key={field.name}>
              <RHFTextField
                name={field.default_field}
                label={field.default_field}
                type={field.field_type}
                required={field.is_required}
                fullWidth
              />
            </Grid>
          ))}
        </Grid>
        <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ marginTop: 2 }}>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            sx={{
              backgroundColor: '#F49935', // Button color set to orange
              '&:hover': {
                backgroundColor: 'darkorange',
              },
            }}
            fullWidth // Button full width
          >
            {offerAmount ? ` Pay (₹${offerAmount}) Register ` : 'Register'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </Stack>
  );
}

OtherProductForm.propTypes = {
  formFieldss: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      required: PropTypes.bool.isRequired,
    })
  ),
  offerAmount: String,
};

OtherProductForm.defaultProps = {
  formFieldss: [],
};
