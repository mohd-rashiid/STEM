import PropTypes from 'prop-types';
// import { useDispatch } from 'react-redux';

// import Button from '@mui/material/Button';
// import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
// import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
// import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import PreviewIcon from '@mui/icons-material/Visibility';
import { Stack, Typography, CircularProgress } from '@mui/material';

// import { useBoolean } from 'src/hooks/use-boolean';
// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

// import { deleteSale } from 'src/server/api/sale';

// import Iconify from 'src/components/iconify';
import Label from 'src/components/label';

// import { ConfirmDialog } from 'src/components/custom-dialog';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function PartnerSchoolTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  handleEditClick,
  page,
  rowsPerPage,
  index,
  tabValue
}) {
  // console.log('row of partner ', row);

  const { createdAt, name, email, phone, partner, lab_model } = row;
  // const dispatch = useDispatch();
  // const confirm = useBoolean();
  // const popover = usePopover();
  // const { role } = useGetRoles();
  // const router = useRouter();
  // const handleEditClick = (_id) => {
  //   navigate(paths.dashboard.sale_view(_id), {
  //     state: _id,
  //   });
  // };
  // eslint-disable-next-line no-shadow
  // const handleViewClick = (_id) => {
  //   router.push({
  //     pathname: paths.dashboard.partnership_schools_view(_id),
  //     query: { state: _id }, // Using query for state information
  //   });
  // };
  // const handleDeleteConfirmClick = (_id) => {
  //   const credentials = {
  //     dispatch,
  //     saleId: _id,
  //   };
  //   dispatch(deleteSale(credentials));
  // };
  // const handleDeleteConfirmClick = (id) => {
  //   const credentials = {
  //     dispatch,
  //     saleId: id,
  //   };

  //   dispatch(deleteSale(credentials));

  //   // Optionally, close the delete dialog if needed
  //   // handleCloseDeleteDialog();
  // };
  return (
    <>
      {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : (
        <TableRow hover selected={selected}>
          {/* <TableCell padding="checkbox">
            <Checkbox checked={selected} onClick={onSelectRow} />
          </TableCell> */}
          <TableCell>
            <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
              {/* {index + 1}    */}
              {(page - 1) * rowsPerPage + index + 1}
            </Typography>
          </TableCell>
          <TableCell>
            <ListItemText
              primary={fDate(createdAt)}
              secondary={fTime(createdAt)}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>

          <TableCell>
            <ListItemText
              primary={name}
              // secondary={total_price}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>
          {/* <TableCell>
            <Label
              variant="soft"
              color={
                (sale_status === 'approved' && 'success') ||
                (sale_status === 'processing' && 'warning') ||
                (sale_status === 'overdue' && 'rejected') ||
                'default'
              }
            >
              {sale_status}
            </Label>
          </TableCell> */}
          {/* <TableCell align="left">
            <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
              {partner_code}
            </Typography>
          </TableCell> */}

          <TableCell>
            <Stack direction="column" spacing={0.5}>
              <Typography sx={{ color: 'black' }}>{email}</Typography>
              <Typography >{phone}</Typography>
            </Stack>
          </TableCell>

          <TableCell>
            {lab_model ? <Typography>{lab_model}</Typography> : <Typography>---</Typography>}
          </TableCell>

          {tabValue === 'subpartner' && (
              <>
                <TableCell align="left">
                  <Stack direction="column" spacing={0.5}>
                    <Typography
                      sx={{ color: 'black', textTransform: 'capitalize' }}
                      variant="caption"
                    >
                      {partner?.name}
                    </Typography>
                    <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
                      {partner?.partner_type?.title}                  
                    </Typography>{' '}
                  </Stack>
                </TableCell>
                {/* 
                <TableCell align="right" sx={{ px: 1 }}>
                  <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
                    <Iconify icon="eva:more-vertical-fill" />
                  </IconButton>
                </TableCell> */}
              </>
            )}

          <TableCell align="left">
            <Label
              variant="soft"
              sx={{
                backgroundColor: '#EAF4FF',
                color: 'blue',
                textTransform: 'none',
                p: 1,
                cursor: 'pointer',
              }}
            >
              <PreviewIcon
                onClick={() => handleEditClick(row)}
                sx={{
                  fontSize: '17px',
                }}
              />
            </Label>
          </TableCell>
        </TableRow>
      )}

      {/* <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem
        // onClick={() => handleEditClick(_id)}
        // onClick={() => {
        //   onViewRow();
        //   popover.onClose();
        // }}
        >
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

        <MenuItem>
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            confirm.onTrue();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem>
      </CustomPopover> */}
      {/* 
      <ConfirmDialog
        open={confirm.value}
        // open={handleDeleteConfirmClick}
        onClose={confirm.onFalse}
        title="Delete"
        // content={`Are you sure want to delete '${total_price}' ?`}
        action={
          <Button
            variant="contained"
            color="error"
            // onClick={onDeleteRow}
            onClick={() => handleDeleteConfirmClick(_id)}
          >
            Delete
          </Button>
        }
      /> */}
    </>
  );
}

PartnerSchoolTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  index: PropTypes.any,
  tabValue: PropTypes.any
};
