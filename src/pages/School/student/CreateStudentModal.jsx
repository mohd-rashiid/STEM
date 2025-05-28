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
} from '@mui/material';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  school: yup.string().required('School is required'),
  class: yup.object().required('Class is required'),
  division: yup.object().required('Division is required'),
});

export default function CreateStudentModal({ open, onClose, onSuccess }) {
  const dispatch = useDispatch();
  const { schoolDivision, schoolClassList } = useSelector((state) => ({
    schoolDivision: state.schoolDivision.schoolDivisions,
    schoolClassList: state.schoolClass.schoolClasses,
  }));

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      school: '',
      class: null,
      division: null,
    },
    resolver: yupResolver(schema),
  });

  const selectedClass = watch('class');

  useEffect(() => {
    if (selectedClass?.value) {
      dispatch(
        getAllSchoolDivision({ page: 1, search: '', schoolClass: selectedClass.value, dispatch })
      );
    }
  }, [dispatch, selectedClass]);

  const onSubmit = async (data) => {
    const payload = {
      name: data.name,
      email: data.email,
      school: data.school,
      class: data.class.value,
      division: data.division.value,
    };
    // const res = await dispatch(createStudent({ body: payload, dispatch }));
    // if (res?.status === 200) {
    //   onSuccess();
    //   reset();
    // }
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
      <DialogTitle>Create New Student</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Name"
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
              />
            )}
          />
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email"
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
              />
            )}
          />
          <Controller
            name="school"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="School"
                error={!!errors.school}
                helperText={errors.school?.message}
                fullWidth
              />
            )}
          />
          <Controller
            name="class"
            control={control}
            render={({ field }) => (
              <Autocomplete
                {...field}
                options={classOptions}
                onChange={(_, val) => field.onChange(val)}
                getOptionLabel={(option) => option.label}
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
          />
          {selectedClass?.value && (
            <Controller
              name="division"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  {...field}
                  options={divisionOptions}
                  onChange={(_, val) => field.onChange(val)}
                  getOptionLabel={(option) => option.label}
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
              )}
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit(onSubmit)}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
}
CreateStudentModal.propTypes = {
  open: PropTypes.any,
  onClose: PropTypes.any,
  onSuccess: PropTypes.any,
};
