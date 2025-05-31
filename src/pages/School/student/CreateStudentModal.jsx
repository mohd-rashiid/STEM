import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Autocomplete,
  Grid,
} from '@mui/material';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';
import { createSchoolStudent, updateStudentDetails } from 'src/server/api/school';
import { LoadingButton } from '@mui/lab';

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  class: yup.object().required('Class is required'),
  division: yup.object().required('Division is required'),
});

export default function CreateStudentModal({ open, onClose, isUpdate }) {
  const dispatch = useDispatch();

  const { schoolDivision, schoolClassList, loading } = useSelector((state) => ({
    schoolDivision: state.schoolDivision.schoolDivisions,
    schoolClassList: state.schoolClass.schoolClasses,
    loading: state.school.loading,
  }));

  const methods = useForm({
    defaultValues: {
      name: isUpdate?.name || '',
      email: isUpdate?.email || '',
      class: isUpdate?.school_class
        ? { label: isUpdate.school_class.title, value: isUpdate.school_class._id }
        : null,
      division: isUpdate?.school_division
        ? { label: isUpdate.school_division.title, value: isUpdate.school_division._id }
        : null,
    },
    resolver: yupResolver(schema),
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = methods;

  const selectedClass = watch('class');

  // When class changes, fetch divisions
  useEffect(() => {
    if (open && selectedClass?.value) {        
      dispatch(
        getAllSchoolDivision({
          page: 1,
          search: '',
          schoolClass: selectedClass?.value,
          dispatch,
        })
      );
    }
  }, [dispatch,open, selectedClass?.value]);

  // When isUpdate is present, reset form with those values
  useEffect(() => {
    if (open && isUpdate) {
      reset({
        name: isUpdate.name || '',
        email: isUpdate.email || '',
        class: isUpdate.school_class
          ? { label: isUpdate.school_class.title, value: isUpdate.school_class._id }
          : null,
        division: isUpdate.school_division
          ? { label: isUpdate.school_division.title, value: isUpdate.school_division._id }
          : null,
      });

      if (isUpdate.school_class?._id) {
        dispatch(
          getAllSchoolDivision({
            page: 1,
            search: '',
            schoolClass: isUpdate.school_class._id,
            dispatch,
          })
        );
      }
    }
  }, [isUpdate,open, reset, dispatch]);

  const onSubmit = async () => {
    const data = methods.getValues();

    const createData = {
      name: data.name,
      email: data.email,
      school_class: data.class?.value,
      school_division: data.division?.value,
    };

    const createCredentials = {
      state: createData,
      reset,
      dispatch,
      handleClose: onClose,
    };

    const updateCredentials = {
      state: createData,
      reset,
      dispatch,
      handleClose: onClose,
      studentId: isUpdate?._id,
    };
    if (isUpdate) {
      dispatch(updateStudentDetails(updateCredentials));
    } else {
      dispatch(createSchoolStudent(createCredentials));
    }
  };

  const classOptions = (schoolClassList?.schoolClasses || []).map((cls) => ({
    label: cls.title,
    value: cls._id,
  }));

  const divisionOptions = (schoolDivision?.schoolDivisions || []).map((div) => ({
    label: div.title,
    value: div._id,
  }));

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isUpdate ? 'Update Student' : 'Create New Student'}</DialogTitle>
      <FormProvider {...methods}>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
              fullWidth
            />
            <TextField
              label="Email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
              fullWidth
            />

            {selectedClass?.value ? (
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    options={classOptions}
                    value={watch('class')}
                    onChange={(_, val) => setValue('class', val)}
                    getOptionLabel={(option) => option.label || ''}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Class"
                        error={!!errors.class}
                        helperText={errors.class?.message}
                        fullWidth
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    options={divisionOptions}
                    value={watch('division')}
                    onChange={(_, val) => setValue('division', val)}
                    getOptionLabel={(option) => option.label || ''}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Division"
                        error={!!errors.division}
                        helperText={errors.division?.message}
                        fullWidth
                      />
                    )}
                  />
                </Grid>
              </Grid>
            ) : (
              <Autocomplete
                options={classOptions}
                value={watch('class')}
                onChange={(_, val) => setValue('class', val)}
                getOptionLabel={(option) => option.label || ''}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Class"
                    error={!!errors.class}
                    helperText={errors.class?.message}
                    fullWidth
                  />
                )}
              />
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <LoadingButton
            variant="contained"
            onClick={handleSubmit(onSubmit)}
            loading={loading}
          >
            {isUpdate ? 'Update' : 'Create'}
          </LoadingButton>
        </DialogActions>
      </FormProvider>
    </Dialog>
  );
}

CreateStudentModal.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  isUpdate: PropTypes.object,
};
