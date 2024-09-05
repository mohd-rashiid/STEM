import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
import { Grid, Stack, Typography } from '@mui/material';

import { registerotherproduct } from 'src/server/api/otherproduct';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

export default function OtherProductForm({ formFieldss, offerAmount,produtid }) {
  console.log('form fields', formFieldss);

 const dispatch = useDispatch()
  const validationSchema = formFieldss.reduce((schema, field) => {
    schema[field.name] = field.required
      ? Yup.string().required(`${field.label} is required`)
      : Yup.string();
    return schema;
  }, {});

  const RegisterSchema = Yup.object().shape(validationSchema);

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    // defaultValues: formFieldss.reduce((values, field) => {
    //   values[field.name] = '';
    //   return values;
    // }, {}),
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  const onSubmit = async (data) => {

    const credentials = { 
      dispatch,
      reset,
      state: {
        ...data,             
        other_product: produtid 
      }
    };
       dispatch(registerotherproduct(credentials));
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
                required={field.is_default_field}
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
              backgroundColor: '#F49935', 
              '&:hover': {
                backgroundColor: 'darkorange',
              },
            }}
            fullWidth 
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
  produtid:String
};

OtherProductForm.defaultProps = {
  formFieldss: [],
};
