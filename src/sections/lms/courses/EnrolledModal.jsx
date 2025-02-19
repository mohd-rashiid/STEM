import React from 'react';
import PropTypes from 'prop-types';

import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Dialog,
  Button,
  Typography,
  IconButton,
  DialogTitle,
  DialogContent,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import icon from 'src/assets/other/Vector.png';

export default function EnrolledModal({ open, onClose, title, academyContents, courseId }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      {/* DialogTitle with close icon */}
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon sx={{ fontSize: 24, fontWeight: 'light' }} />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ textAlign: 'center', p: 4 }}>
        <CheckCircleIcon sx={{ fontSize: 80, color: '#4CAF50' }} />
        <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>
          Course Enrolled Successfully
        </Typography>
        <Box display="flex" alignItems="flex-start" justifyContent="center" sx={{ mt: 1 }}>
          <Box
            component="img"
            src={icon}
            alt="Course Icon"
            sx={{ width: 18, height: 18, mr: 1, mt: 0.5 }} // Adjust size and alignment
          />
          <Typography variant="body2" color="textSecondary">
            {title}
          </Typography>
        </Box>
        <Button
          href={
            academyContents?.contents?.length > 0
              ? paths.auth.course_content_view(academyContents?.contents[0]?._id)
              : paths.public.course_view(title.replace(/\s+/g, '-'))
          }
          variant="contained"
          sx={{ mt: 3, backgroundColor: '#1A447B', width: '250px' }}
        >
          Start Learning
        </Button>
      </DialogContent>
    </Dialog>
  );
}

EnrolledModal.propTypes = {
  open: PropTypes.any,
  onClose: PropTypes.any,
  title: PropTypes.any,
  academyContents: PropTypes.any,
  courseId: PropTypes.any,
};
