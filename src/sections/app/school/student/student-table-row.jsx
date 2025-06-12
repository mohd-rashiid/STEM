import PropTypes from 'prop-types';
import { TableRow, TableCell, ListItemText, IconButton } from '@mui/material';
import Iconify from 'src/components/iconify';
import { useState } from 'react';
import CreateStudentModal from 'src/pages/School/student/CreateStudentModal';
import ViewStudentModal from './ViewStudentModal';

// Format date as dd/mm/yyyy
const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};
export default function StudentTableRow({ row, selected }) {
  const { createdAt, name, email, school_class, school_division } = row;

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);

  return (
    <>
      <TableRow hover selected={selected}>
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

        <TableCell align="start">{email}</TableCell>
        <TableCell align="start">{school_class?.title}</TableCell>
        <TableCell align="start">{school_division?.title}</TableCell>
        <TableCell align="start">{formatDate(createdAt)}</TableCell>

        <TableCell align="start">
          <IconButton onClick={() => setOpenCreateModal(true)}>
            <Iconify icon="solar:pen-bold" />
          </IconButton>
          <IconButton onClick={() => setOpenViewModal(true)}>
            <Iconify icon="solar:eye-bold" />
          </IconButton>
        </TableCell>
      </TableRow>

      <CreateStudentModal
        open={openCreateModal}
        isUpdate={row}
        onClose={() => setOpenCreateModal(false)}
      />

      <ViewStudentModal
        open={openViewModal}
        data={row}
        onClose={() => setOpenViewModal(false)}
      />
    </>
  );
}

StudentTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
};
