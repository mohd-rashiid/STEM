import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';

// import { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// // import { Box, Autocomplete } from '@mui/material';

// import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

// import { getAllPartner } from 'src/server/api/partner';
// import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
// ----------------------------------------------------------------------

export default function EarningsTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  setSelectedPartnerType,
  setSelectedPartner,
  // dateFilter,
  dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  // const { data: userType } = useGetEncryptLocalData('partnerType');
  // const { role } = useGetRoles();

  // const { partnersList } = useSelector((state) => ({
  //   partnerType: state.partnerType.partnerType,
  //   partnersList: state.partner.partner,
  // }));
  const { state, setState } = dateFilter;

  // partner type
  // const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  // const handleAutocompleteChange = (e, newValue) => {
  //   setSelectedPartnerType(newValue || '');
  // };
  // const optionPartnerType = [
  //   { label: 'All', value: '' },
  //   ...(partnerType?.partnerTypes || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];
  // const handleTextFieldChange = (event) => {
  //   setPartnerTypeSearchText(event.target.value);
  // };
  // useEffect(() => {
  //   if (userType === 'country_head' || role === 'super_admin') {
  //     const credentials = {
  //       page: '',
  //       search: partnerTypeSearchText,
  //       dispatch,
  //       limit: '',
  //       sort: '',
  //     };
  //     dispatch(getAllPartnerType(credentials));
  //   }
  // }, [dispatch, partnerTypeSearchText, role, userType]);

  // partner
  // const [partnerSearchText, setPartnerSearchText] = useState('');
  // const handlePartnerAutocompleteChange = (e, newValue) => {
  //   setSelectedPartner(newValue || '');
  // };
  // const optionPartner = [
  //   { label: 'All', value: '' },
  //   ...(partnersList?.partners || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const handleEntersPartner = (textEntered) => {
  //   setPartnerSearchText(textEntered);
  // };

  // useEffect(() => {
  //   if (userType === 'country_head' || role === 'super_admin') {
  //     const credentials = {
  //       page: '',
  //       search: partnerSearchText,
  //       dispatch,
  //       limit: '',
  //       type: '',
  //       partner_type: '',
  //       country: '',
  //     };
  //     dispatch(getAllPartner(credentials));
  //   }
  // }, [dispatch, partnerSearchText, role, userType]);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        justifyContent="space-between"
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        {/* {userType === 'country_head' ||
          (role === 'super_admin' && (
            <Stack flexDirection="row">
              <Stack lg={3} sx={{ mr: 2 }}>
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: 200 }}
                  options={optionPartner}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  onChange={handlePartnerAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner"
                      onChange={handleEntersPartner}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
                />
              </Stack>
              <Stack lg={3}>
                <Autocomplete
                  id="partnerType-select-demo"
                  sx={{ width: 200 }}
                  options={optionPartnerType}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner Type"
                      onChange={handleTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
                />
              </Stack>
            </Stack>
          ))} */}

        <Stack flexDirection="row" lg={4}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="filled"
            inputProps={{ maxLength: 4 }}
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setState({
                ...state,
                from: e.target.value,
              })
            }
          />
          <TextField
            name="date"
            label="To Date"
            sx={{ width: '100%' }}
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setState({
                ...state,
                to: e.target.value,
              })
            }
          />
        </Stack>

        {/* {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: 1 }}
            lg={6}
          >
            <TextField
              fullWidth
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search for a Earning"
              size="small"
              className="small-select"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

         
          </Stack>
        )} */}
      </Stack>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 140 }}
      >
        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:printer-minimalistic-bold" />
          Print
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:import-bold" />
          Import
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:export-bold" />
          Export
        </MenuItem>
      </CustomPopover>
    </>
  );
}

EarningsTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  setSelectedPartnerType: PropTypes.func,
  setSelectedPartner: PropTypes.func,
  onFilters: PropTypes.func,
};
