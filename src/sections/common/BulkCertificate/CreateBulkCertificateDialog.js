import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Box, Stack, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';

import { createBulkCertificateV5 } from 'src/server/api/bulkCertificate';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

CreateBulkCertificateDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateBulkCertificateDialog({ open, setOpen }) {
  const settings = useSettingsContext();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  // eslint-disable-next-line global-require
  const xlsx = require('xlsx');

  const [uploadedExcelDataAsJson, setUploadedExcelDataAsJson] = useState();
  const [successMsg, setSuccessMsg] = useState('');

  const { loading } = useSelector((state) => ({
    loading: state.bulkCertificate.loading,
  }));

  const RegisterAcademySchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    type: Yup.string().required('Type is required'),
  });

  const defaultValues = useMemo(
    () => ({
      title: '',
      type: '',
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleClose = () => {
    setOpen(false);
    reset();
    setSuccessMsg('');
    setUploadedExcelDataAsJson([]);
  };

  const onSubmit = handleSubmit(async (data) => {
    const studentList = uploadedExcelDataAsJson?.map((item) => ({
      name: item?.Name,
      title: item?.Title,
      phone: item?.Phone?.toString(),
      email: item?.Email,
      is_email_required: item?.IsEmailRequired === 'yes',
    }));
    const createData = {
      title: data?.title,
      type: data?.type,
      student_list: studentList,
    };
    const credentials = {
      state: createData,
      handleClose,
      dispatch,
    };
    dispatch(createBulkCertificateV5(credentials));
  });

  const typeValues = [
    {
      label: 'Select...',
      value: '',
    },
    {
      label: 'Exam',
      value: 'exam',
    },
    {
      label: 'Course',
      value: 'course',
    },
    {
      label: 'Other',
      value: 'other',
    },
  ];

  const readUploadFile = (files) => {
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target.result;
        const workbook = xlsx.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = xlsx.utils.sheet_to_json(worksheet);
        setUploadedExcelDataAsJson(json);
        setSuccessMsg('File uploaded successfully!');
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    // accept: '.pdf', // Change the file extension based on your requirement
    multiple: false,
    onDrop: readUploadFile,
  });

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">Create Bulk Certificates</DialogTitle>
        <DialogContent>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack spacing={3} mt={1}>
              <RHFTextField name="title" label="Title" required />
              <RHFSelect
                native
                name="type"
                label="Type"
                InputLabelProps={{ shrink: true }}
                required
              >
                {typeValues?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </RHFSelect>
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <div {...getRootProps()}>
                    <input {...getInputProps()} />
                    <Button
                      variant="outlined"
                      startIcon={<Iconify icon="ph:grid-four-thin" sx={{ color: '#B76E00' }} />}
                    >
                      Upload Excel
                    </Button>
                  </div>
                  <Typography
                    ml={1}
                    component="a"
                    href="/assets/Excel/bulk _certificate_download_sample_file.xlsx"
                    download="Bulk Certificate Download Sample File.xlsx"
                    variant="body2"
                    display="flex"
                    alignItems="center"
                    color={settings?.themeMode === 'dark' ? '#7b9ce6' : 'unset'}
                  >
                    <DownloadIcon fontSize="small" />
                    download sample
                  </Typography>
                </Stack>
                {successMsg && (
                  <Typography
                    variant="body2"
                    color="#22C55E"
                    display="flex"
                    alignItems="center"
                    pt={0.7}
                  >
                    <CheckCircleIcon fontSize="small" color="success" sx={{ mr: 0.5 }} />
                    {successMsg}
                  </Typography>
                )}
              </Box>

              <Stack direction="row" justifyContent="end" spacing={1} my={2}>
                <LoadingButton
                  sx={{
                    backgroundColor: '#418E8C',
                    color: 'white',
                  }}
                  type="submit"
                  variant="contained"
                  color="info"
                  loading={isSubmitting || loading}
                  autoFocus
                >
                  Create
                </LoadingButton>
                <Button autoFocus onClick={handleClose}>
                  Cancel
                </Button>
              </Stack>
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
