import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

import { Box, Stack, Button, Divider, Typography, IconButton } from '@mui/material';

import Iconify from 'src/components/iconify';
import { RHFTextField } from 'src/components/hook-form';

function SupportMaterial() {
  const { control } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'support_material',
  });

  const handleAdd = () => {
    append({
      name: '',
      description: '',
    });
  };

  const handleRemove = (index) => {
    remove(index);
  };

  return (
    <div>
      <Typography sx={{ marginY: '1rem', fontWeight: '600' }}>Support Material</Typography>

      <Box sx={{ py: 1 }}>
        <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={2.5}>
          {fields?.length >= 1 &&
            fields?.map((item, index) => (
              <Stack key={item.id} alignItems="flex-end" p={0}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
                  <RHFTextField
                    size="small"
                    name={`support_material[${index}].name`}
                    label="Name"
                    InputLabelProps={{ shrink: true }}
                  />

                  <RHFTextField
                    size="small"
                    name={`support_material[${index}].description`}
                    label="Description"
                    InputLabelProps={{ shrink: true }}
                  />

                  <IconButton size="small" color="error" onClick={() => handleRemove(index)}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Stack>
              </Stack>
            ))}
        </Stack>

        <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

        <Stack
          spacing={3}
          direction={{ xs: 'column', md: 'row' }}
          alignItems={{ xs: 'flex-end', md: 'center' }}
        >
          <Button
            size="small"
            color="primary"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={handleAdd}
            sx={{ flexShrink: 0 }}
          >
            Add Support Material
          </Button>
        </Stack>
      </Box>
    </div>
  );
}

export default SupportMaterial;

SupportMaterial.propTypes = {};
