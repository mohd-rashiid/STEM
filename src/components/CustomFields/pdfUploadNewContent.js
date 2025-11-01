import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useDropzone } from 'react-dropzone';

import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Box, Chip, Stack, IconButton, Typography, CircularProgress } from '@mui/material';

import { fData } from 'src/utils/format-number';

import download from 'src/assets/other/download.png';

import { post } from '../../server/api/http';
import { RHFUploadAvatar } from '../hook-form';
import { activeSnack } from '../../server/store/common';

export const PdfUploadCustomContent = ({
  title,
  uploadUrl,
  deleteUrl,
  setImagesPreview,
  imagesPreview,
  isMultiple,
  theme,
  onChangeUpdate,
  isUpdate,
  width,
}) => {
  const dispatch = useDispatch();
  const uploadBaseUrl = `/file/admin/upload`;
  const deleteDefaultUrl = deleteUrl || '/file/admin/delete';
  const imageSize = 4;

  const [fileSizeIssue, setFileSizeIssue] = useState('');
  const [deleteLoad, setDeleteLoad] = useState({
    status: false,
    id: '',
  });
  console.log(deleteLoad);
  const [uploadLoad, setUploadLoad] = useState(false);

  // size of the file
  function bytesToSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)), 10);
    if (bytes === 0) return '0 Byte';
    return {
      size: `${Math.round(bytes / 1024 ** i, 2)} ${sizes[i]}`,
      sizeInKb: Math.round(bytes / 1024),
    };
  }
  console.log(theme);
  // Function to handle file selection
  const handleFileSelect = (acceptedFiles) => {
    setUploadLoad(true);

    const files = acceptedFiles;

    const { size, sizeInKb } = bytesToSize(files[0]?.size);

    if (sizeInKb >= imageSize * 1024) {
      setFileSizeIssue(`${size} file size is too large - Max Limit ${imageSize}MB`);
    } else {
      setFileSizeIssue('');
      uploadingImage(files);
    }

    setUploadLoad(false);
  };

  const uploadingImage = (files) => {
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        if (reader.readyState === 2) {
          try {
            setUploadLoad(true);

            const res = await post(uploadBaseUrl, { file: reader.result });

            if (res) {
              // If single-file mode (isMultiple is false/undefined), replace the file instead of appending
              if (!isMultiple) {
                setImagesPreview([res]);
              } else {
                setImagesPreview([...imagesPreview, res]);
              }
              dispatch(activeSnack({ type: 'success', message: 'Uploaded SuccessFully' }));
              setUploadLoad(false);
            }
          } catch (error) {
            console.log('error =>>>>>>>>>>>>>>>>>', error);

            setUploadLoad(false);
            dispatch(activeSnack({ type: 'error', message: 'Upload Fail' }));
          }
        }
      };

      reader.readAsDataURL(file);
    });
  };

  // Hook for handling file drop and selection
  const { getRootProps, getInputProps } = useDropzone({
    // accept: '.pdf', // Change the file extension based on your requirement
    multiple: false,
    onDrop: handleFileSelect,
  });

  const handleRemove = async (id) => {
    try {
      setDeleteLoad({
        status: true,
        id,
      });
      const res = await post(deleteDefaultUrl, {
        public_id: id,
      });
      if (
        res?.result === 'ok' ||
        res?.result === 'not found' ||
        res?.message === 'File deleted successfully'
      ) {
        setImagesPreview(imagesPreview?.filter((img) => img.public_id !== id));
        dispatch(activeSnack({ type: 'success', message: 'File removed' }));
      } else {
        dispatch(activeSnack({ type: 'error', message: 'File delete fail, try again' }));
      }
      setDeleteLoad({
        status: false,
        id,
      });
      if (isUpdate && onChangeUpdate) {
        onChangeUpdate(id, 'remove');
      }
    } catch (error) {
      setDeleteLoad({
        status: false,
        id,
      });
      dispatch(activeSnack({ type: 'error', message: 'File delete fail, try again' }));
    }
  };

  const handleDropNewFile = (file) => {
    handleFileSelect(file);
    theme?.handleDrop(file);
  };

  return (
    <div>
      {!isMultiple && imagesPreview?.length >= 1 ? (
        ''
      ) : (
        <>
          {theme?.type === 'standard' && (
            <RHFUploadAvatar
              handleRemoveImage={() => handleRemove(imagesPreview[0]?.public_id)}
              imagesPreview={imagesPreview}
              name=""
              maxSize={imageSize * 1024 * 1024}
              onDrop={handleDropNewFile}
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 3,
                    mx: 'auto',
                    display: 'block',
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  Allowed *.jpeg, *.jpg, *.png, *.gif
                  <br /> max size of {fData(imageSize * 1024 * 1024)}
                </Typography>
              }
            />
          )}

          {theme?.type === 'basic' && (
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <Stack flexDirection="row" alignItems="center">
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  spacing={1}
                  sx={{
                    width: 128,
                    height: 48,
                    // p:1.5,
                    borderRadius: 1,
                    border: '1px dashed #919EAB33',
                    textAlign: 'center',
                    backgroundColor: '#919EAB14',
                    color: '#b0b0b0',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'row',
                    '&:hover': { borderColor: '#888' },
                  }}
                >
                  <CloudUploadIcon fontSize="medium" sx={{ color: '#b0b0b0' }} />
                  <Typography variant="body2" sx={{ fontSize: 12, color: '#b0b0b0' }}>
                    Upload File
                  </Typography>
                  {uploadLoad && <CircularProgress size={16} sx={{ color: '#b0b0b0' }} />}
                </Stack>
                {fileSizeIssue && (
                  <Chip sx={{ mx: 1 }} label={fileSizeIssue} color="error" variant="outlined" />
                )}
              </Stack>
            </div>
          )}
        </>
      )}

      {theme?.type === 'basic' && imagesPreview?.length >= 1 && (
        <Stack flexDirection="column">
          {imagesPreview?.map((img, key) => (
            <Stack direction="row" alignItems="center">
              <Stack
                key={key}
                sx={{ width: '100%', backgroundColor: '#F6F7F8', borderRadius: '8px', p: 0.5 }}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Stack direction="row" alignItems="center" pl={1}>
                  {/* <img
                  alt={img?.public_id}
                  src={img?.url}
                  style={{
                    width: '80px',
                    height: '60px',
                    objectFit: 'contain',
                    filter:
                      deleteLoad?.status && deleteLoad?.id === img?.public_id
                        ? 'grayscale(1)'
                        : 'none',
                  }}
                /> */}

                  <img
                    alt={img?.public_id}
                    src={download}
                    style={{
                      width: '20px',
                      height: '20px',
                      objectFit: 'contain',
                      borderRadius: '5px',
                      filter:
                        deleteLoad?.status && deleteLoad?.id === img?.public_id
                          ? 'grayscale(1)'
                          : 'none',
                    }}
                  />
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', width: '100%', pl: 1 }}>
                    <Typography sx={{ fontSize: '10px' }}>{img?.url}</Typography>
                  </Box>
                </Stack>

                {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                  <CircularProgress size={14} sx={{ mx: 1 }} />
                ) : (
                  // <IconButton
                  //   onClick={() => handleRemove(img?.public_id)}
                  //   color="error"
                  //   sx={{ width: 30, height: 30, mx: 1 }}
                  // >
                  //   <DeleteIcon fontSize="small" />
                  // </IconButton>
                  ''
                )}
              </Stack>
              <IconButton
                onClick={() => handleRemove(img?.public_id)}
                color="error"
                sx={{ width: 30, height: 30, mx: 1 }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          ))}
        </Stack>
      )}
    </div>
  );
};

PdfUploadCustomContent.propTypes = {
  title: PropTypes.string,
  theme: PropTypes.shape({
    type: PropTypes.string,
    name: PropTypes.string,
    handleDrop: PropTypes.func,
  }),
  uploadUrl: PropTypes.string,
  deleteUrl: PropTypes.string,
  setImagesPreview: PropTypes.func,
  imagesPreview: PropTypes.any,
  isMultiple: PropTypes.bool,
  onChangeUpdate: PropTypes.any,
  isUpdate: PropTypes.any,
  width: PropTypes.any,
};

PdfUploadCustomContent.defaultProps = {
  theme: {
    type: 'basic',
  },
};
