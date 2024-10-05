import PropTypes from 'prop-types';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import ListItemText from '@mui/material/ListItemText';
import PreviewIcon from '@mui/icons-material/Visibility';
import { Stack, Typography, CircularProgress } from '@mui/material';

import { fDate, fTime } from 'src/utils/format-time';

import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function DirectPartnerSchoolTableRow({
  row,
  loading,
  colSpan,
  handleEditClick,
  page,
  rowsPerPage,
  index,
  isSubPartner,
}) {
  const { createdAt, name, email, phone, partner, lab_model } = row;
  return (
    <>
      {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : (
        <TableRow>
          <TableCell>
            <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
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
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell>

          <TableCell>
            <Stack direction="column" spacing={0.5}>
              <Typography sx={{ color: 'black' }}>{email}</Typography>
              <Typography>{phone}</Typography>
            </Stack>
          </TableCell>

          <TableCell>
            {lab_model ? <Typography>{lab_model?.title}</Typography> : <Typography>---</Typography>}
          </TableCell>

          {isSubPartner && (
            <TableCell align="left">
              <Stack direction="column" spacing={0.5}>
                <Typography>
                  {partner?.name}
                </Typography>
                <Typography variant="caption">
                  {partner?.partner_type?.title}
                </Typography>{' '}
              </Stack>
            </TableCell>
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
    </>
  );
}

DirectPartnerSchoolTableRow.propTypes = {
  row: PropTypes.object,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  index: PropTypes.any,
  isSubPartner: PropTypes.any,
};
