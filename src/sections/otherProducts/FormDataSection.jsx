import React, { useState } from 'react';

import { Add as AddIcon } from '@mui/icons-material';
import {
  Box,
  Stack,
  Button,
  Dialog,
  TextField,
  IconButton,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

export default function FormDataSection() {
  const [formFields, setFormFields] = useState([
    { id: Date.now(), name: 'Field 1' }, // Example initial field
  ]);
  const [open, setOpen] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');

  const handleAddField = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setNewFieldName('');
  };

  const handleSaveField = () => {
    if (newFieldName.trim()) {
      setFormFields([...formFields, { id: Date.now(), name: newFieldName }]);
      handleCloseModal();
    }
  };

  const handleDeleteField = (id) => {
    setFormFields(formFields.filter((item) => item.id !== id));
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Form Fields</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddField}>
          New Field
        </Button>
      </Stack>

      {formFields.length > 0 ? (
        <Stack spacing={2}>
          {formFields.map((field) => (
            <Stack
              key={field.id}
              direction="row"
              alignItems="center"
              spacing={2}
              mb={2}
              sx={{ border: '1px solid #ddd', padding: 2, borderRadius: 1 }}
            >
              <Typography>{field.name}</Typography>
              <IconButton onClick={() => handleDeleteField(field.id)}>d</IconButton>
            </Stack>
          ))}
        </Stack>
      ) : (
        <Typography>No fields available</Typography>
      )}

      <Dialog open={open} onClose={handleCloseModal}>
        <DialogTitle>New Field</DialogTitle>
        <DialogContent>
          <Stack direction="row" spacing={0}>
            <Button
              // onClick={() => setSelectedCategory('partner')}
              sx={{
                backgroundColor: 'white',
                color: 'black',
                borderRadius: '8px 0 0 8px',
                border: '1px solid gray',
                width: '120px',
                '&:hover': {
                  backgroundColor: '#005d50',
                  color: 'white',
                },
              }}
            >
              Defualt
            </Button>
            <Button
              // onClick={() => setSelectedCategory('other')}
              sx={{
                backgroundColor: 'white',
                color: 'black',
                borderRadius: '0 8px 8px 0',
                border: '1px solid gray',
                width: '120px',
                '&:hover': {
                  backgroundColor: '#005d50',
                  color: 'white',
                },
              }}
            >
              Custom
            </Button>
          </Stack>
          <TextField
            label="Field Name"
            value={newFieldName}
            onChange={(e) => setNewFieldName(e.target.value)}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSaveField} color="primary" backgroundColor="success">
            Add
          </Button>
          <Button onClick={handleCloseModal}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
