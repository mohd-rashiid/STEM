import PropTypes from 'prop-types';
import { Dialog, DialogTitle, DialogContent, Stack, Typography, IconButton } from '@mui/material';
import Iconify from 'src/components/iconify';

const DetailItem = ({ icon, value }) => (
  <Stack direction="row" spacing={2} alignItems="center">
    <Iconify icon={icon} width={27} />
    <Typography variant="body2" sx={{ fontWeight: 600 }}>
      {value || '—'}
    </Typography>
  </Stack>
);

export default function ViewStudentModal({ open, onClose, data }) {
  if (!data) return null;

  const { name, email, school_class, school_division, createdAt } = data;

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Student Details
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 16, top: 16 }}>
          <Iconify icon="eva:close-fill" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          <DetailItem icon="solar:user-bold" value={name} />
          <DetailItem icon="solar:letter-bold" value={email} />

          {/* Inline Class & Division row without icons */}
          {/* Inline Class & Division row */}
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Class with icon */}
            <Stack direction="row" spacing={2} alignItems="center">
              <Iconify icon="solar:book-bold" width={27} />
              <Typography variant="body2">
                <strong>Class:</strong>{' '}
                {school_class?.title || <span style={{ color: '#999' }}>—</span>}
              </Typography>
            </Stack>

            {/* Division without icon */}
            <Typography variant="body2">
              <strong>Division:</strong>{' '}
              {school_division?.title || <span style={{ color: '#999' }}>—</span>}
            </Typography>
          </Stack>

          <DetailItem icon="solar:calendar-bold" value={formatDate(createdAt)} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

ViewStudentModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  data: PropTypes.object,
};

DetailItem.propTypes = {
  icon: PropTypes.string.isRequired,
  value: PropTypes.string,
};
