import PropTypes from 'prop-types';

import { Box, Card, Stack, TextField, Autocomplete } from '@mui/material';

ClassToolBar.propTypes = {
  filterData: PropTypes.any,
};

export default function ClassToolBar({ filterData }) {
  const {
    optionLabmodel,
    optionSession,
    handleAutocompleteChangeLabModel,
    handleTextFieldChangeLabModel,
    handleAutocompleteChangeSession,
    handleTextFieldChangeSession,
  } = filterData;
  return (
    <Card>
      <Stack direction="row" spacing={2} m={2}>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionLabmodel}
          autoHighlight
          getOptionLabel={(option) => option.label}
          // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
          onChange={handleAutocompleteChangeLabModel}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Lab Model"
              onChange={handleTextFieldChangeLabModel}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionSession}
          autoHighlight
          getOptionLabel={(option) => option.label}
          // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
          onChange={handleAutocompleteChangeSession}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Session"
              onChange={handleTextFieldChangeSession}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>
    </Card>
  );
}
