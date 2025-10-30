import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useFieldArray, useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { LoadingButton } from '@mui/lab';
// @mui
import {
  Grid,
  Stack,
  Dialog,
  CardMedia,
  Typography,
  DialogContent,
  Box,
  Checkbox,
  DialogTitle,
  IconButton,
} from '@mui/material';

// components

import FormProvider, {
  RHFTextField,
  RHFRadioGroup,
  OspSelectAutocomplete,
} from 'src/components/hook-form';
import { getAllLabModel } from 'src/server/api/labModel';
import { useSelector } from 'react-redux';
import CloseIcon from '@mui/icons-material/Close';

PlatformSelectPopup.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function PlatformSelectPopup({ open, setOpen, isUpdate }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { labModelList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
  }));
  const handleClose = () => {
    setOpen(false);
  };

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const AltTextSchema = Yup.object().shape({
    alt_text: Yup.object().shape({
      english: Yup.string(),
      arabic: Yup.string(),
    }),
    link: Yup.string(),
    link_type: Yup.string(),
  });

  const defaultValues = useMemo(
    () => ({
      alt_text: {
        english: isUpdate?.alt_text?.english || '',
        arabic: isUpdate?.alt_text?.arabic || '',
      },
      link: isUpdate?.link,
      link_type: isUpdate?.link_type || 'INTERNAL',
    }),
    [isUpdate]
  );

  const methods = useForm({
    resolver: yupResolver(AltTextSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    control,
    watch,
    formState: { isSubmitting },
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
    handleClose();
  };

  useEffect(() => {
    reset(defaultValues);
  }, [isUpdate, reset, defaultValues]);

  // const onSubmit = handleSubmit(async (data) => {
  //   // console.log(data);
  //   handleAddAltTextToImage(data);
  //   handleClear();
  // });

  const stemCenterOptions = [
    {
      label: 'Basic',
      value: 'BASIC',
    },
    {
      label: 'Advanced',
      value: 'ADVANCED',
    },
    {
      label: 'Premium',
      value: 'PREMIUM',
    },
  ];

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'platforms',
  });

  const platforms = watch('platforms') || [];

  const findPlatformIndex = (type) => fields.findIndex((p) => p.type === type);
  const hasPlatform = (type) => findPlatformIndex(type) !== -1;

  // ✅ Toggle platforms (prevent duplicates)
  const handleTogglePlatform = (type) => {
    const idx = findPlatformIndex(type);
    if (idx !== -1) {
      remove(idx);
    } else {
      const base = { type };
      if (type === 'SCHOOL') base.lab_models = [];
      if (type === 'STEM_CENTER') base.center_categories = [];
      append(base);
    }
  };

  // ✅ Update lab models only for SCHOOL
  const handleLabModelsChange = (_, newValue) => {
    console.log('newValue=>>>>>>>>>.', newValue);

    const idx = findPlatformIndex('SCHOOL');
    if (idx === -1) return;

    const safe = Array.isArray(newValue) ? newValue : [];
    const values = safe.map((i) => i.value);

    console.log('values =>>>>>>>>>>>>>>>>>>>>>', values);

    update(idx, {
      ...fields[idx],
      lab_models: values,
    });
  };

  // ✅ Update center category only for STEM_CENTER
  const handleStemCenterChange = (updated) => {
    const idx = findPlatformIndex('STEM_CENTER');
    if (idx === -1) return;
    update(idx, { ...platforms[idx], center_categories: updated });
  };

  const selectedLabModelIds = fields[findPlatformIndex('SCHOOL')]?.lab_models || [];

  const selectedLabModelOptions = selectedLabModelIds
    .map((id) => optionLabModel.find((opt) => opt.value === id))
    .filter(Boolean); // removes undefined

  return (
    <div>
      <Dialog
        // fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: 'absolute', top: 0, right: 0, m: 1 }}
        >
          <CloseIcon sx={{ fontSize: '20px' }} />
        </IconButton>
        <DialogTitle>Select Platform</DialogTitle>
        <DialogContent sx={{ minWidth: '550px', p: 2 }}>
          <Stack spacing={3} sx={{ pt: 0, pl: 0, mt: 0 }}>
            <Stack spacing={2}>
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('ACADEMY')}
                >
                  <Checkbox
                    color="success"
                    checked={hasPlatform('ACADEMY')}
                    // onChange={() => handleTogglePlatform('ACADEMY')}
                  />
                  <Typography variant="body2">Academy</Typography>
                </Stack>
              </Box>

              {/* SCHOOL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('SCHOOL')}
                >
                  <Checkbox
                    checked={hasPlatform('SCHOOL')}
                    // onChange={() => handleTogglePlatform('SCHOOL')}
                    color="success"
                  />
                  <Typography variant="body2">School</Typography>
                </Stack>

                {hasPlatform('SCHOOL') && (
                  <Stack p={3}>
                    <OspSelectAutocomplete
                      name={`platforms.${findPlatformIndex('SCHOOL')}.lab_models`}
                      label="Lab Models"
                      options={optionLabModel}
                      multiple
                      value={selectedLabModelOptions}
                      onChange={(event, newValue) => handleLabModelsChange(event, newValue || [])}
                    />
                  </Stack>
                )}
              </Box>

              {/* STEM CENTER */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('STEM_CENTER')}
                >
                  <Checkbox
                    color="success"
                    checked={hasPlatform('STEM_CENTER')}
                    // onChange={() => handleTogglePlatform('STEM_CENTER')}
                  />
                  <Typography variant="body2">Stem Centre</Typography>
                </Stack>

                {hasPlatform('STEM_CENTER') && (
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="start"
                    spacing={1}
                    pl={4}
                    pt={1}
                  >
                    {stemCenterOptions.map((i) => {
                      const idx = findPlatformIndex('STEM_CENTER');
                      const selected =
                        platforms[idx]?.center_categories?.includes(i.value) || false;

                      return (
                        <Box
                          key={i.value}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '0.35px solid #DFE3E8',
                            p: '6px',
                            borderRadius: '8px',
                          }}
                        >
                          <Checkbox
                            checked={selected}
                            onChange={() => {
                              const current = platforms[idx]?.center_categories || [];
                              const updated = selected
                                ? current.filter((v) => v !== i.value)
                                : [...current, i.value];
                              handleStemCenterChange(updated);
                            }}
                            size="small"
                            sx={{ p: 0.5 }}
                          />
                          <Typography variant="body2" pr={1} mt={0.3}>
                            {i.label}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Stack>
                )}
              </Box>
            </Stack>
          </Stack>
        </DialogContent>
      </Dialog>
    </div>
  );
}
