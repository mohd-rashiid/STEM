import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import { Chip, Stack, Switch, TableRow, TableCell, IconButton, Typography } from '@mui/material';

// import { useBoolean } from 'src/hooks/use-boolean';

import { LoadingButton } from '@mui/lab';

import { useBoolean } from 'src/hooks/use-boolean';

import { deleteMemberRole } from 'src/server/api/memberRole';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';
import { usePopover } from 'src/components/custom-popover';
import { ConfirmDialog } from 'src/components/custom-dialog';
// import { usePopover } from 'src/components/custom-popover';

export default function MemberRoleTableRow({
  row,
  selected,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  loading,
  onChangeStatus,
}) {
  const { title, _id, is_active, options } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();

  const handleCloseDeleteDialog = () => {
    confirm.onFalse();
  };
  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      memberRoleId: id,
      dispatch,
      handleCloseDeleteDialog,
    };
    dispatch(deleteMemberRole(credentials));
  };
  function toCamelCase(str) {
    return str
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell>
          <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
            {(page - 1) * rowsPerPage + index + 1}
          </Typography>
        </TableCell>

        <TableCell
          sx={{
            maxWidth: '200px',
            minWidth: '150px',
            wordWrap: 'break-word',
            whiteSpace: 'normal',
            pr: 2,
          }}
        >
          <TextMaxLine line={2}>
            <Typography variant="caption">{title || '--'}</Typography>
          </TextMaxLine>
        </TableCell>
        <TableCell
          sx={{
            maxWidth: '200px',
            minWidth: '150px',
            wordWrap: 'break-word',
            whiteSpace: 'normal',
            pr: 2,
          }}
        >
          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap rowGap={1}>
            {options?.map((option, idx) => (
              <Chip key={idx} label={toCamelCase(option.module)} size="small" variant="outlined" />
            ))}
          </Stack>
        </TableCell>
        {/* <TableCell align="right" minWidth="350px">
          <Stack flexDirection="row" alignItems="center" justifyContent="start">
            <Switch checked={is_active} onChange={handleToggleActive} />
            <span style={{ marginRight: '8px' }}>Active</span>
          </Stack>
        </TableCell> */}
        <TableCell>
          <Stack direction="row" alignItems="center">
            <Switch
              color="success"
              checked={is_active}
              onChange={(e) => onChangeStatus(_id, e.target.checked)}
            />{' '}
            <Typography variant="caption">Active</Typography>
          </Stack>
        </TableCell>

        <TableCell align="left" sx={{ px: 1 }}>
          <IconButton onClick={() => handleEditClick(row)} sx={{ color: 'gray', ml: 1 }}>
            <Iconify icon="solar:pen-bold" />
          </IconButton>
          <IconButton
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
            sx={{ color: 'gray' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" sx={{ color: 'error.main' }} />
          </IconButton>
        </TableCell>
      </TableRow>
      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${title}' ?`}
        action={
          <LoadingButton
            variant="contained"
            loading={loading}
            color="error"
            onClick={() => handleDeleteConfirmClick(_id)}
          >
            Delete
          </LoadingButton>
        }
      />
    </>
  );
}

MemberRoleTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
  handleEditClick: PropTypes.func,
  index: PropTypes.number,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  loading: PropTypes.any,
  onChangeStatus: PropTypes.any,
};
