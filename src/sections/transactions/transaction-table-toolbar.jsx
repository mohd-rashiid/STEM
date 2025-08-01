// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Button, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function TransactionsTableToolbar({
  // filters,
  type,
  setType,

  dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();

  const { state: stateValue, setState: setStateValue } = dateFilter;

  // const { studentList } = useSelector((state) => ({
  //   studentList: state?.student.students,
  // }));
  // const [studentSearchText, setStudentSearchText] = useState('');

  // const optionStudent = [
  //   { label: 'All', value: '' },
  //   ...(studentList?.students || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeStudent = (e, newValue) => {
  //   setSelectedStudent(newValue || '');
  // };

  // const handleTextFieldChangeStudent = (event) => {
  //   setStudentSearchText(event.target.value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: studentSearchText,
  //     limit: 10,
  //     school: '',
  //     student_type: '',
  //     dispatch,
  //   };
  //   dispatch(getUse(credentials));
  // }, [dispatch, studentSearchText]);

  const typeOptions = [
    { label: 'All', value: '' },
    { label: 'Course', value: 'COURSE' },
    { label: 'Registration', value: 'REGISTRATION' },
  ];

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        <Stack flexDirection="row" lg={6}>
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
              setStateValue({
                ...stateValue,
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
              setStateValue({
                ...stateValue,
                to: e.target.value,
              })
            }
          />
        </Stack>

        <Stack pl={1}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle2"> Type :</Typography>
            {typeOptions?.map((i) => (
              <Button
                variant={i?.value === type ? 'contained' : 'outlined'}
                onClick={() => setType(i?.value)}
                color="warning"
                sx={{
                  color: i?.value === type ? 'white' : '',
                }}
              >
                {i?.label}
              </Button>
            ))}
          </Stack>
        </Stack>
        {/* <Stack lg={3}>
          <Autocomplete
            id="country-select-demo"
            sx={{ width: 250 }}
            options={optionStudent}
            autoHighlight
            size="small"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChangeStudent}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Student"
                onChange={handleTextFieldChangeStudent}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack> */}

        {/* <Select
            value={saleStatus}
            onChange={handleSaleStatusChange}
           
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
             
                {option.label}
              </MenuItem>
            ))}
          </Select> */}
        {/* </FormControl> */}
        {/* <DatePicker
          label="Start date"
          value={filters.startDate}
          onChange={handleFilterStartDate}
          slotProps={{ textField: { fullWidth: true } }}
          sx={{
            maxWidth: { md: 180 },
          }}
        />

        <DatePicker
          label="End date"
          value={filters.endDate}
          onChange={handleFilterEndDate}
          slotProps={{
            textField: {
              fullWidth: true,
              error: dateError,
              helperText: dateError && 'End date must be later than start date',
            },
          }}
          sx={{
            maxWidth: { md: 180 },
            [`& .${formHelperTextClasses.root}`]: {
              position: { md: 'absolute' },
              bottom: { md: -40 },
            },
          }}
        /> */}
        {/* <Stack flexDirection="row" lg={6}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="standard"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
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
            variant="standard"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                to: e.target.value,
              })
            }
          />
        </Stack> */}

        {/* {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: '100%' }}
            lg={6}
          >
            <TextField
              fullWidth
              // value={filters.name}
              className="small-select"
              onChange={handleFilterName}
              placeholder="Search order ID, partner code"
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

TransactionsTableToolbar.propTypes = {
  // filters: PropTypes.object,
  dateFilter: PropTypes.object,

  type: PropTypes.any,
  setType: PropTypes.any,
};
