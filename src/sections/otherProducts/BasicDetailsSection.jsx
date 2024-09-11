import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';

import { Box, Stack, Button, Switch, TextField, Typography } from '@mui/material';

import { RHFEditor } from 'src/components/hook-form';

BasicDetailsSection.propTypes = {
    control: PropTypes.func,
    watch: PropTypes.func,
}

export default function BasicDetailsSection({ control, watch }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <Box sx={{ overflowY: 'auto', height: '500px', pt: 1 }}>
      <Stack
        sx={{
          display: 'flex',
          flexDirection: 'row',
          mb: 2,
          justifyContent: 'space-between',
        }}
      >
        <Stack spacing={2} direction="column" width="100%">
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField label="Title" required {...field} />
            )}
          />
        </Stack>
      </Stack>

      <Stack spacing={1.5} mb={1}>
        <Typography variant="subtitle2">Description</Typography>
        <Controller
          name="description"
          control={control}
          render={({ field }) => <RHFEditor simple {...field} />}
        />
      </Stack>

      <Typography sx={{ marginY: '1rem', fontWeight: '600' }}>Category</Typography>

      <Stack direction="row" spacing={0} sx={{ mb: 2, alignItems: 'center' }}>
        <Stack direction="row" spacing={0}>
          <Button
            onClick={() => setSelectedCategory('partner')}
            sx={{
              backgroundColor: selectedCategory === 'partner' ? '#007867' : 'white',
              color: selectedCategory === 'partner' ? 'white' : 'black',
              borderRadius: '8px 0 0 8px',
              border: '1px solid gray',
              width: '120px',
              '&:hover': {
                backgroundColor: '#005d50',
                color: 'white',
              },
            }}
          >
            Partner
          </Button>
          <Button
            onClick={() => setSelectedCategory('other')}
            sx={{
              backgroundColor: selectedCategory === 'other' ? '#007867' : 'white',
              color: selectedCategory === 'other' ? 'white' : 'black',
              borderRadius: '0 8px 8px 0',
              border: '1px solid gray',
              width: '120px',
              '&:hover': {
                backgroundColor: '#005d50',
                color: 'white',
              },
            }}
          >
            Other
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" ml={2}>
          <Controller
            name="paymentRequired"
            control={control}
            render={({ field }) => (
              <Switch
                {...field}
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />
          <Typography>Payment Required</Typography>
        </Stack>
      </Stack>

      {watch('paymentRequired') && (
        <Stack direction="row" spacing={2} alignItems="center">
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <TextField label="Price" {...field} sx={{ flex: 1 }} />
            )}
          />
          <Controller
            name="offerPrice"
            control={control}
            render={({ field }) => (
              <TextField label="Offer Price" {...field} sx={{ flex: 1 }} />
            )}
          />
          <Controller
            name="partnerCommission"
            control={control}
            render={({ field }) => (
              <TextField label="Partner Commission" {...field} sx={{ flex: 1 }} />
            )}
          />
        </Stack>
      )}
    </Box>
  );
}
