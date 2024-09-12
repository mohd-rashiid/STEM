import React, { useState } from 'react';

import FeedIcon from '@mui/icons-material/Feed';
import EditIcon from '@mui/icons-material/Edit';
import ErrorIcon from '@mui/icons-material/Error';
import DeleteIcon from '@mui/icons-material/Delete';
import { Add as AddIcon } from '@mui/icons-material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import {
  Box,
  Stack,
  Button,
  Dialog,
  TextField,
  IconButton,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
  TextField as MuiTextField
} from '@mui/material';

export default function FormDataSection() {
  const [formFields, setFormFields] = useState([
    { id: Date.now(), name: 'Name', type: 'default' },
    { id: Date.now(), name: 'Email', type: 'custom' },
  ]);
  const [open, setOpen] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState('default'); 

  const handleAddField = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setNewFieldName('');
    setNewFieldType('default');
  };

  const handleSaveField = () => {
    if (newFieldName.trim()) {
      setFormFields([...formFields, { id: Date.now(), name: newFieldName, type: newFieldType }]);
      handleCloseModal();
    }
  };

  const handleDeleteField = (id) => {
    setFormFields(formFields.filter((item) => item.id !== id));
  };

  const handleTypeChange = (type) => {
    setNewFieldType(type);
    setNewFieldName(''); // Reset field name when changing type
  };

  return (
    <Box
      sx={{
        padding: 3,
        maxWidth: '600px',
        marginLeft: { lg: '0', xs: 'auto' },
        marginRight: { lg: 'auto', xs: 'auto' },
      }}
    >
      <Stack
        direction="row"
        justifyContent="flex-end"
        alignItems="center"
        mb={2}
        sx={{
          backgroundColor: '#F5F5F5', 
          borderRadius: 1, 
          padding: 1, 
        }}
      >
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddField}
          sx={{ backgroundColor: 'black', color: 'white' }}
        >
          New Field
        </Button>
      </Stack>

      {formFields.length > 0 ? (
        <Stack spacing={1}>
          {formFields.map((field) => (
            <Stack
              key={field.id}
              direction="row"
              alignItems="center"
              spacing={3}
              mb={2}
              sx={{
                border: '1px solid #ddd',
                padding: 1,
                borderRadius: 1,
                maxWidth: '600px',
                width: '100%',
              }}
            >
              {/* Icons on the left side */}
              <Stack direction="row" alignItems="center" spacing={1}>
                <DragIndicatorIcon color='Grey 300'/>
                <FeedIcon />
              </Stack>

              {/* Field name and type aligned inline */}
              <Typography
                sx={{
                  marginRight: 2,
                  flexGrow: 1,
                  display: 'flex',
                  alignItems: 'center',
                  minWidth: '150px',
                  fontWeight: 'bold',
                }}
              >
                {field.name} {field.type === 'default' && <Box sx={{ color: 'red' }}>*</Box>}
                </Typography>

              <Typography
                sx={{
                  backgroundColor: field.type === 'default' ? '#ffedcc' : '#e0e0e0',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  fontWeight: 'bold',
                  color: field.type === 'default' ? '#d35400' : '#555',
                }}
              >
                {field.type.charAt(0).toUpperCase() + field.type.slice(1)}
              </Typography>

              {/* Edit and Delete buttons placed closer */}
              <Stack direction="row" spacing={1}>
                <IconButton size="small">
                  <EditIcon />
                </IconButton>
                <IconButton size="small" onClick={() => handleDeleteField(field.id)}>
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Stack>
          ))}
        </Stack>
      ) : (
        <Typography>No fields available</Typography>
      )}

      {/* Bottom note */}
      <Box
        sx={{
          backgroundColor: '#e6f7ff',
          padding: '8px',
          borderRadius: 1,
          marginTop: 2,
          display: 'flex', 
          alignItems: 'center', 
          gap: 1, 
        }}
      >
        <ErrorIcon color="success" />
        <Typography>Form data marked with * are required.</Typography>
      </Box>

      {/* Dialog for adding new field */}
      <Dialog
        open={open}
        onClose={handleCloseModal}
        sx={{ '& .MuiDialog-paper': { width: '600px' } }} // Custom width for dialog
      >
        <DialogTitle>New Field</DialogTitle>
        <DialogContent>
          <Stack direction="row" spacing={0} mb={2}>
            <Button
              onClick={() => handleTypeChange('default')}
              sx={{
                backgroundColor: newFieldType === 'default' ? '#005d50' : 'white',
                color: newFieldType === 'default' ? 'white' : 'black',
                borderRadius: '8px 0 0 8px',
                border: '1px solid gray',
                width: '120px',
                '&:hover': {
                  backgroundColor: '#005d50',
                  color: 'white',
                },
              }}
            >
              Default
            </Button>
            <Button
              onClick={() => handleTypeChange('custom')}
              sx={{
                backgroundColor: newFieldType === 'custom' ? '#005d50' : 'white',
                color: newFieldType === 'custom' ? 'white' : 'black',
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
          {newFieldType === 'custom' ? (
            <Autocomplete
              options={['Option 1', 'Option 2', 'Option 3']} // Example options
              renderInput={(params) => <MuiTextField {...params} label="Custom Field" />}
              fullWidth
            />
          ) : (
            <TextField
              label="Field Name"
              value={newFieldName}
              onChange={(e) => setNewFieldName(e.target.value)}
              fullWidth
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSaveField} color="primary">
            Add
          </Button>
          <Button onClick={handleCloseModal}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
