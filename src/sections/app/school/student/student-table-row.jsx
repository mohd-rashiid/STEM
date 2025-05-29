import PropTypes from 'prop-types';
import { TableRow, TableCell, ListItemText, IconButton } from '@mui/material';
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import Iconify from 'src/components/iconify';
import { useState } from 'react';
import CreateStudentModal from 'src/pages/School/student/CreateStudentModal';

// Format date as dd/mm/yyyy
const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export default function StudentTableRow({ row, selected }) {
  const { createdAt, name, email, school_class, school_division } = row;

  // const dispatch = useDispatch();
  // const navigate = useNavigate();

  // const [openModal, setOpenModal] = useState(false);
  const [openCreateModal, setOpenCreateModal] = useState(false);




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

        <TableCell align="center">{formatDate(createdAt)}</TableCell>

        <TableCell align="start">
          <IconButton onClick={() => setOpenCreateModal(true)}>
            <Iconify icon="solar:pen-bold" />
          </IconButton>
          {/* <IconButton onClick={handleViewClick}>
            <Iconify icon="solar:eye-bold" />
          </IconButton> */}
        </TableCell>
      </TableRow>

      <CreateStudentModal
        open={openCreateModal}
        isUpdate={row}
        // row={row}
        onClose={() => setOpenCreateModal(false)}
      />
    </>
  );
}

StudentTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  // loading: PropTypes.bool,
  // index: PropTypes.number,
  // page: PropTypes.number,
  // rowsPerPage: PropTypes.number,
};
