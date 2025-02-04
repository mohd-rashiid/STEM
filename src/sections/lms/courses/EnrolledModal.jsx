import React from 'react';
import PropTypes from 'prop-types';

import MenuBookIcon from '@mui/icons-material/MenuBook';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Box, Dialog, Button, Typography, DialogContent } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

export default function EnrolledModal({ open, onClose, title, academyContents, courseId }) {

  console.log('academyContents',academyContents);
  

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogContent sx={{ textAlign: 'center', p: 4 }}>
        <CheckCircleIcon sx={{ fontSize: 80, color: '#4CAF50' }} />
        <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>
          Course Enrolled Successfully
        </Typography>
        <Box display="flex" alignItems="center" justifyContent="center" sx={{ mt: 1 }}>
          <MenuBookIcon sx={{ fontSize: 18, mr: 1, color: 'gray' }} />
          <Typography variant="body1" color="textSecondary">
            {title}
          </Typography>
        </Box>
        <Button
          href={
            academyContents?.contents.length > 0
              ? paths.auth.course_content_view(academyContents?.contents[0]?.mainContent?._id)
              : paths.public.course_view(courseId)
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
