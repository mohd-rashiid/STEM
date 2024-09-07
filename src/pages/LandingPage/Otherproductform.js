// eslint-disable-next-line import/no-unresolved
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
import { Grid, Stack, Typography } from '@mui/material';

import { registerotherproduct } from 'src/server/api/otherproduct';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

import OtherproductModal from './OtherproductModal';

export default function OtherProductForm({ formFieldss, offerAmount, produtid }) {
 
  const [modalopen, setmodalopen] = useState(false);

  const dispatch = useDispatch();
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

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  }

  const onSubmit = async (data) => {
    const customFieldsArray = [];

    const lowerCaseData = Object.keys(data).reduce((acc, key) => {
      const field = formFieldss.find((f) =>
        f.is_default_field ? f.default_field === key : f.custom_field.title === key
      );

      if (field && !field.is_default_field) {
        customFieldsArray.push({
          custom_field: field.custom_field._id,
          value: data[key],
        });
      } else {
        acc[key.toLowerCase()] = data[key];
      }

      return acc;
    }, {});

    const credentials = {
      dispatch,
      reset,
      setmodalopen,
      state: {
        ...lowerCaseData,
        other_product: produtid,
        custom_field_data: customFieldsArray,
      },
    };
    dispatch(registerotherproduct(credentials));
 
  };

  return (
    <>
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
                  name={field.is_default_field ? field.default_field : field.custom_field.title}
                  label={
                    field.is_default_field
                      ? capitalizeFirstLetter(field.default_field)
                      : capitalizeFirstLetter(field.custom_field.title)
                  }
                  type={field.is_default_field ? field.field_type : field.custom_field.type}
                  required={
                    field.is_default_field ? field.is_required : field.custom_field.required
                  }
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
      {modalopen && <OtherproductModal open={modalopen} setOpen={setmodalopen} />}
    </>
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
  produtid: String,
};

OtherProductForm.defaultProps = {
  formFieldss: [],
};
