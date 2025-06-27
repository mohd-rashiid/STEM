import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { useDispatch, useSelector } from 'react-redux';
  import * as xlsx from 'xlsx';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Stack,
  Dialog,
  Typography,
  DialogTitle,
  DialogContent,
  Autocomplete,
  TextField,
} from '@mui/material';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import FormProvider from 'src/components/hook-form';

import { bulkUploadSchoolStudents } from 'src/server/api/school';
import { getAllSchoolClass } from 'src/server/api/schoolClass';
import { getAllSchoolDivision } from 'src/server/api/schoolDivision';

CreateBulkStudentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateBulkStudentDialog({ open, setOpen }) {
  const settings = useSettingsContext();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  const [uploadedExcelDataAsJson, setUploadedExcelDataAsJson] = useState([]);
  const [successMsg, setSuccessMsg] = useState('');
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedDivision, setSelectedDivision] = useState(null);

  const { loading, schoolDivision, schoolClassList } = useSelector((state) => ({
    loading: state.school.loading,
    schoolDivision: state.schoolDivision.schoolDivisions,
    schoolClassList: state.schoolClass.schoolClasses,
  }));

  useEffect(() => {
    dispatch(getAllSchoolClass({ page: 1, search: '', dispatch }));
  }, [dispatch]);

  useEffect(() => {
    if (selectedClass?.value) {
      dispatch(
        getAllSchoolDivision({ page: 1, search: '', schoolClass: selectedClass?.value, dispatch })
      );
    }
  }, [dispatch, selectedClass]);

  const methods = useForm({ defaultValues: {} });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const handleClose = () => {
    setOpen(false);
    reset();
    setSuccessMsg('');
    setUploadedExcelDataAsJson([]);
    setSelectedClass(null);
    setSelectedDivision(null);
  };

  const optionClass = (schoolClassList?.schoolClasses || []).map((cls) => ({
    label: cls?.title,
    value: cls?._id,
  }));

  const optionDivision = (schoolDivision?.schoolDivisions || []).map((div) => ({
    label: div?.title,
    value: div?._id,
  }));

  const onSubmit = handleSubmit(async () => {
    if (!selectedClass || !selectedDivision) return;

    const modifiedData = uploadedExcelDataAsJson?.map((item) => ({
      name: item?.Name,
      school_class: item?.SchoolClass,
      school_division: item?.schoolDivision,
      email: item?.Email,
    }));

    const credentials = {
      state: {
        school_student_data: modifiedData,
        school_class: selectedClass?.value,
        school_division: selectedDivision?.value,
      },
      dispatch,
      handleClose,
    };

    dispatch(bulkUploadSchoolStudents(credentials));
  });

  const readUploadFile = (files) => {
    if (!selectedClass || !selectedDivision) {
      setSuccessMsg('Please select class and division before uploading.');
      return;
    }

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
    multiple: false,
    onDrop: readUploadFile,
  });

  const handleDownloadSample = () => {
    const sampleData = [{ No: '', Name: '', Email: '' }];
    const worksheet = xlsx.utils.json_to_sheet(sampleData);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Students');
    xlsx.writeFile(workbook, 'Bulk_Student_Sample.xlsx');
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle id="responsive-dialog-title">Bulk Students</DialogTitle>
      <DialogContent>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack spacing={3} mt={1}>
            <Autocomplete
              options={optionClass}
              value={selectedClass}
              onChange={(e, newValue) => {
                setSelectedClass(newValue);
                setSelectedDivision(null);
              }}
              renderInput={(params) => <TextField {...params} label="Select Class" required />}
            />

            <Autocomplete
              options={optionDivision}
              value={selectedDivision}
              onChange={(e, newValue) => setSelectedDivision(newValue)}
              renderInput={(params) => <TextField {...params} label="Select Division" required />}
              disabled={!selectedClass}
            />

            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <div {...getRootProps()}>
                  <input {...getInputProps()} />
                  <Button
                    variant="outlined"
                    startIcon={<Iconify icon="ph:grid-four-thin" sx={{ color: '#B76E00' }} />}
                    disabled={!selectedClass || !selectedDivision}
                  >
                    Upload Excel
                  </Button>
                </div>

                {/* ✅ FIXED DOWNLOAD BUTTON */}
                <Typography
                  ml={1}
                  component="span"
                  onClick={(e) => {
                    e.preventDefault();
                    handleDownloadSample();
                  }}
                  variant="body2"
                  display="flex"
                  alignItems="center"
                  color={settings?.themeMode === 'dark' ? '#7b9ce6' : 'unset'}
                  sx={{ background: 'none', border: 'none', cursor: 'pointer' }}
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
                sx={{ backgroundColor: '#418E8C', color: 'white' }}
                type="submit"
                variant="contained"
                color="info"
                loading={isSubmitting || loading}
                disabled={!uploadedExcelDataAsJson?.length}
              >
                Create
              </LoadingButton>
              <Button onClick={handleClose}>Cancel</Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
