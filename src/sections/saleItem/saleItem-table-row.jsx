import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
// eslint-disable-next-line import/no-extraneous-dependencies

import { enqueueSnackbar } from 'notistack';

import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import ShareIcon from '@mui/icons-material/Share';
import ListItemText from '@mui/material/ListItemText';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Avatar, IconButton, CircularProgress } from '@mui/material';

import * as hooks from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { deleteSale } from 'src/server/api/sale';

import { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SaleItemTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
}) {
  const {
    title,
    school_class,
    school_division,
    is_completed,
    _id,
    images

  } = row;
  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const router = hooks.useRouter();

  const handleEditClick = (id) => {
    router.push({
      pathname: paths.dashboard.sale_view(id),
      query: { state: id },
    });
  };

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      dispatch,
      saleId: id,
    };
    dispatch(deleteSale(credentials));
  };
  const handleCopy = () => {
    console.log('Link copied to clipboard');
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };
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
          <TableCell>
            <Avatar src={images[0]?.url} />
          </TableCell>

          <TableCell>
            <ListItemText
              primary={title}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>

          <TableCell>
            <IconButton>
              <VisibilityIcon />
            </IconButton>
          </TableCell>
          <TableCell>
            <Button
              variant="text"
              color="inherit"
              sx={{ color: "gray" }}
              size="small"
              startIcon={<ShareIcon />}
              style={{ whiteSpace: 'nowrap' }}
            >
              Share
            </Button>

            {/* <CopyToClipboard text={`${paths.auth.course}?ref='12344`} onCopy={handleCopy}>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
                style={{ whiteSpace: 'nowrap' }}
              >
                Share Course
              </Button>
            </CopyToClipboard> */}
          </TableCell>

        </TableRow>
      )}

    </>
  );
}

SaleItemTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
};
