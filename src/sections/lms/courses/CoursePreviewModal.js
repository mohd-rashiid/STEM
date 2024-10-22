import React from 'react';
import PropType from 'prop-types';

import CloseIcon from '@mui/icons-material/Close';
import { Box, Modal, Stack, IconButton, Typography } from '@mui/material';




const CoursePreviewModal = ({ open, handleClose, previews }) => (
  <Modal
    open={open}
    onClose={handleClose}
    aria-labelledby="course-preview-modal-title"
    aria-describedby="course-preview-modal-description"
  >
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        borderRadius: '12px',
        boxShadow: 24,
        p: 4,
        border:0
      }}
    >
      {/* Close Icon in the top-right corner */}
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          color: 'grey.500',
        }}
      >
        <CloseIcon />
      </IconButton>

      <Typography id="course-preview-modal-title" variant="h6" component="h2">
        Course Previews
      </Typography>
      
      <Stack spacing={2} mt={2}>
        {previews?.map((preview, index) => (
          <Typography key={index}>{preview}</Typography>
        ))}
      </Stack>
    </Box>
  </Modal>
);

export default CoursePreviewModal;

CoursePreviewModal.propTypes = {
  open: PropType.any,
  handleClose: PropType.any,
  previews: PropType.any,
};
