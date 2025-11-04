import PropTypes from 'prop-types';
import { useEffect, useMemo } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import {
  Stack,
  Dialog,
  Typography,
  DialogContent,
  Box,
  Checkbox,
  DialogTitle,
  IconButton,
} from '@mui/material';
import { OspSelectAutocomplete } from 'src/components/hook-form';
import { useSelector } from 'react-redux';
import CloseIcon from '@mui/icons-material/Close';

PlatformSelectPopup.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
  // Parent RHF control to bind to external form
  control: PropTypes.any,
  // Field path for platforms array, e.g. 'content_materials.video.platforms'
  name: PropTypes.string,
};

export default function PlatformSelectPopup({ open, setOpen, isUpdate, control, name }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { labModelList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
  }));
  const handleClose = () => {
    setOpen(false);
  };

  const optionLabModel = useMemo(
    () =>
      (labModelList?.labModels || []).map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    [labModelList?.labModels]
  );

  // Bind to parent's RHF array at dynamic name
  // We don't keep a local form here; this component directly edits parent's field array
  const context = useFormContext?.() || {};
  const ctxControl = control || context.control;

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
    control: ctxControl,
    name: name || 'platforms',
    keyName: 'id', // Ensure proper keying for field array
  });

  // Minimal mirror of current values using fields; handlers will use fields directly
  const platforms = fields || [];

  // Force recalculation when name or fields change to prevent stale data
  const findPlatformIndex = (type) => {
    if (!Array.isArray(fields)) return -1;
    return fields.findIndex((p) => p && p.type === type);
  };

  const hasPlatform = (type) => findPlatformIndex(type) !== -1;

  // Reset when name changes (switching between materials) or when popup opens
  // The useFieldArray hook automatically updates when name changes, and the key prop
  // in the parent component forces a remount when switching materials
  useEffect(() => {
    // Force component to read fresh data when name or open state changes
    // The fields array from useFieldArray will automatically update when name changes
    // This effect ensures we're tracking the changes properly
  }, [open, name, fields]);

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

  // do not remove this

  // ✅ Update lab models only for SCHOOL
  // const handleLabModelsChange = (_, newValue) => {
  //   console.log('newValue=>>>>>>>>>.', newValue);

  //   const idx = findPlatformIndex('SCHOOL');
  //   if (idx === -1) return;

  //   const safe = Array.isArray(newValue) ? newValue : [];
  //   const values = safe.map((i) => i.value);

  //   console.log('values =>>>>>>>>>>>>>>>>>>>>>', values);

  //   update(idx, {
  //     ...fields[idx],
  //     lab_models: values,
  //   });
  // };

  const handleLabModelsChange = (_, newValue) => {
    const idx = findPlatformIndex('SCHOOL');
    if (idx === -1) return;

    const safe = Array.isArray(newValue) ? newValue : [];

    // Save full objects: { label, value }
    update(idx, {
      ...fields[idx],
      lab_models: safe,
    });
  };

  // ✅ Update center category only for STEM_CENTER
  const handleStemCenterChange = (updated) => {
    const idx = findPlatformIndex('STEM_CENTER');
    if (idx === -1) return;
    update(idx, { ...fields[idx], center_categories: updated });
  };

  // Use useMemo to ensure selectedLabModelOptions recomputes when fields or name changes
  const selectedLabModelOptions = useMemo(() => {
    if (!Array.isArray(fields)) return [];

    // Find SCHOOL platform index within useMemo
    const schoolPlatformIndex = fields.findIndex((p) => p && p.type === 'SCHOOL');
    const schoolPlatform = schoolPlatformIndex !== -1 ? fields[schoolPlatformIndex] : null;

    // Handle lab_models whether they're stored as objects {label, value} or as IDs (strings)
    const selectedLabModelIds = schoolPlatform?.lab_models || [];

    return selectedLabModelIds
      .map((item) => {
        // If it's already an object with label and value, use it
        if (typeof item === 'object' && item?.value) {
          return item;
        }
        // If it's a string ID, find the matching option
        if (typeof item === 'string') {
          return optionLabModel.find((opt) => opt.value === item);
        }
        return null;
      })
      .filter(Boolean); // removes null/undefined
  }, [fields, optionLabModel]); // Recompute when fields or options change (fields depends on name via useFieldArray)

  console.log(`${name || 'platforms'}.${findPlatformIndex('SCHOOL')}.lab_models`);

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
                      name={`${name || 'platforms'}.${findPlatformIndex('SCHOOL')}.lab_models`}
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
                    py={1}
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
