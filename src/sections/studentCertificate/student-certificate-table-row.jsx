// eslint-disable-next-line import/no-extraneous-dependencies
import jsPDF from 'jspdf';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
// import { toPng } from 'html-to-image';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography, ListItemText, CircularProgress } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { useState } from 'react';
import { useNavigate } from 'react-router';

import { paths } from 'src/routes/routes/paths';

import { fDate, fTime } from 'src/utils/format-time';

import { deleteExam } from 'src/server/api/exam';
import backgroundImage from 'src/assets/Dashboard/certificate.png';
import StudentCertificate from 'src/pages/Common/Certificate/student-certificate-download';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import StudentCertificateDialog from './StudentCertificateDialog';

// ----------------------------------------------------------------------

export default function StudentCertificateTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  handleEditClick,
  index,
  page,
  rowsPerPage,
  studentId,
}) {
  // const certificateRef = useRef(null);
  const { certificate_number, createdAt, student, student_exam, _id } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const navigate = useNavigate();
  console.log(role);

  const [certificateModal, setCertificateModal] = useState(false);
  const certificateDate = fDate(createdAt);

  const certificateData = {
    name: student?.name,
    date: certificateDate,
    certificateNUmber: certificate_number,
    exam: student_exam?.exam?.title,
  };

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      ExamId: id,
      dispatch,
    };

    dispatch(deleteExam(credentials));
    confirm.onFalse();
  };
  const handleViewClick = (id) => {
    navigate(paths.dashboard.exam_view(id), {
      state: id,
    });
    // handleCloseMenu();
  };

  // const handleCertificateModal = () => {
  //   setCertificateModal(true);
  // };

  const handleDownloadPDF = () => {
    const contentWidth = 297; // Width of content in millimeters
    const contentHeight = 210; 
    // eslint-disable-next-line new-cap
    const doc = new jsPDF({
      orientation: contentWidth > contentHeight ? 'l' : 'p',
    });
    const certificateContent = document.getElementById('certificate-content');

    if (certificateContent) {
      doc.addImage(backgroundImage, 'PNG', 0, 0, 297, 210); // Add background image
      doc.setFontSize(14);
      doc.setTextColor('#030303');
      doc.text(certificate_number, 90, 21.3, { align: 'left' });
      doc.setFontSize(28);
      doc.setTextColor('#030303');
      doc.text(student?.name, 147, 118, { align: 'center' }); // Add name
      doc.setFontSize(18);
      doc.text('in recognition of his/her participation in the', 147, 133, { align: 'center' }); // Add participation text
      doc.setFontSize(25);
      doc.setTextColor('#030303');
      doc.text(student_exam?.exam?.title, 147, 145, { align: 'center' }); // Add test name
      doc.setFontSize(14);
      doc.setTextColor('#030303');
      doc.text(certificateDate, 68, 197.5, { align: 'left' });
      doc.save(`${student_exam?.exam?.title}certificate.pdf`);
    }
  };

  return (
    <>
      {certificateModal && (
        <StudentCertificateDialog
          setOpen={setCertificateModal}
          open={certificateModal}
          certificateData={certificateData}
        />
      )}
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

          <TableCell>{certificate_number}</TableCell>

          <TableCell>
            <Button variant="outlined" onClick={handleDownloadPDF}>
              Download
            </Button>
          </TableCell>

          <TableCell>{student?.name}</TableCell>

          <TableCell>{student?.email}</TableCell>

          <TableCell>{student_exam?.exam?.title}</TableCell>

          {/* <TableCell align="right" sx={{ px: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell> */}
        </TableRow>
      )}

      <Stack display="none">
        <StudentCertificate id="certificate-content" backgroundImage={backgroundImage} />
      </Stack>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem onClick={() => handleViewClick(_id)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>

        <MenuItem onClick={() => handleEditClick(row)}>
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
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${certificate_number}' ?`}
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

StudentCertificateTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.any,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
  studentId: PropTypes.any,
};
