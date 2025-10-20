import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography } from '@mui/material';
import ListItemText from '@mui/material/ListItemText';

import { paths } from 'src/routes/routes/paths';

import { CurrencySwitch } from 'src/hooks/use-currency';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { fDate, fTime } from 'src/utils/format-time';

import Label from 'src/components/label';

export default function EarningTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  index,
  page,
  rowsPerPage,
  filterData,
}) {
  const {
    // commission_percentage,
    // total_price,
    createdAt,
    status,
    commission_amount,
    partner,
    sale_item_type,
    total_price_without_tax,
    sale,
  } = row;

  const currency = CurrencySwitch();
  const { role } = useGetRoles();

  const handleSaleItemName = () =>
    sale?.other_product?.title || sale?.lab_model?.title || sale?.course?.title || '---';

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
          {(page - 1) * rowsPerPage + index + 1}
        </Typography>
      </TableCell>
      <TableCell>
        <ListItemText
          primary={`${fDate(createdAt)} ${fTime(createdAt)}`}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
        />
      </TableCell>
      <TableCell align="left">
        <Stack direction="column">
          <Typography variant="body2">
            {handleSaleItemName().charAt(0).toUpperCase() +
              handleSaleItemName().slice(1).toLowerCase()}
          </Typography>
          <Label
            color={sale_item_type === 'school' ? 'success' : 'info'}
            sx={{ width: 'fit-content' }}
          >
            {sale_item_type}
          </Label>
        </Stack>
      </TableCell>

      <TableCell align="left">
        <Typography sx={{ textTransform: 'capitalize' }} variant="caption">
          {currency} {total_price_without_tax?.toFixed(2)}
        </Typography>
      </TableCell>
      <TableCell>
        <ListItemText
          primary={
            <>
              ₹ {commission_amount.toFixed(2)}&nbsp;
              {/* <span style={{ color: 'gray' }}>({commission_percentage}%)</span> */}
            </>
          }
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
        />
      </TableCell>
      {(filterData?.sortTab !== 'direct' || role === 'super_admin') && (
        <TableCell align="left" sx={{ display: 'flex', flexDirection: 'column' }}>
          <Link to={paths.dashboard.partner_view(partner?._id)}>
            <Typography
              sx={{ textTransform: 'capitalize', fontWeight: 'bold', fontSize: '13px' }}
              variant="caption"
            >
              {partner?.name || '---'}
            </Typography>
          </Link>
          <Typography sx={{ textTransform: 'capitalize', mt: 0.5 }} variant="caption">
            {partner?.partner_type?.title || partner?.type || '---'}
          </Typography>
        </TableCell>
      )}
      <TableCell>
        <Label
          variant="soft"
          color={
            (status === 'approved' && 'success') ||
            (status === 'processing' && 'warning') ||
            (status === 'overdue' && 'rejected') ||
            'default'
          }
        >
          {status}
        </Label>
      </TableCell>
    </TableRow>
  );
}

EarningTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  filterData: PropTypes.any,
};
