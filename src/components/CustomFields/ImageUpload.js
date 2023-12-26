import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useDropzone } from 'react-dropzone';

import DeleteIcon from '@mui/icons-material/Delete';
import { Chip, Stack, Button, IconButton, CircularProgress } from '@mui/material';

import { post } from '../../server/api/http';
import { activeSnack } from '../../server/store/common';

export const FileUploadCustom = ({
  title,
  uploadUrl,
  deleteUrl,
  setImagesPreview,
  imagesPreview,
  isMultiple,
}) => {
  const dispatch = useDispatch();
  const uploadBaseUrl = `/image/admin/upload${uploadUrl}`;
  const deleteDefaultUrl = deleteUrl || '/image/admin/delete';
  const imageSize = 2;

  const [fileSizeIssue, setFileSizeIssue] = useState('');
  const [deleteLoad, setDeleteLoad] = useState({
    status: false,
    id: '',
  });
  const [uploadLoad, setUploadLoad] = useState(false);

  // Function to handle file selection
  const handleFileSelect = (acceptedFiles) => {
    setUploadLoad(true);

    const files = acceptedFiles;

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

    const { size, sizeInKb } = bytesToSize(files[0]?.size);

    if (sizeInKb >= imageSize * 1024) {
      setFileSizeIssue(`${size} file size is too large - Max Limit ${imageSize}MB`);
    } else {
      setFileSizeIssue('');
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = async () => {
          if (reader.readyState === 2) {
            try {
              setUploadLoad(true);

              const res = await post(uploadBaseUrl, { image: reader.result });
              console.log(res);
              if (res) {
                setImagesPreview([...imagesPreview, res]);
                dispatch(activeSnack({ type: 'success', message: 'Uploaded SuccessFully' }));
                setUploadLoad(false);
              }
            } catch (error) {
              setUploadLoad(false);
              dispatch(activeSnack({ type: 'error', message: 'Upload Fail' }));
            }
          }
        };

        reader.readAsDataURL(file);
      });
    }

    setUploadLoad(false);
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
      if (res?.result === 'ok' || res?.result === 'not found') {
        setImagesPreview(imagesPreview?.filter((img) => img.public_id !== id));
        dispatch(activeSnack({ type: 'success', message: 'Image removed' }));
      } else {
        dispatch(activeSnack({ type: 'error', message: 'Image delete fail, try again' }));
      }
      setDeleteLoad({
        status: false,
        id,
      });
    } catch (error) {
      setDeleteLoad({
        status: false,
        id,
      });
      dispatch(activeSnack({ type: 'error', message: 'Image delete fail, try again' }));
    }
  };

  return (
    <div>
      {!isMultiple && imagesPreview?.length >= 1 ? (
        ''
      ) : (
        <div {...getRootProps()}>
          <input {...getInputProps()} />
          <Stack flexDirection="row" alignItems="center">
            <Button variant="outlined" color="inherit" sx={{ color: 'gray' }}>
              {title || 'Select File'} {uploadLoad && <CircularProgress size={14} sx={{ mx: 1 }} />}
            </Button>
            {fileSizeIssue && (
              <Chip sx={{ mx: 1 }} label={fileSizeIssue} color="error" variant="outlined" />
            )}
          </Stack>
        </div>
      )}
      {imagesPreview?.length >= 1 && (
        <Stack flexDirection="row">
          {imagesPreview?.map((img, key) => (
            <Stack
              key={key}
              sx={{ mt: 3, width: '100%', backgroundColor: 'ThreeDFace', borderRadius: 1, p: 1 }}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mr={2}
            >
              <Stack direction="row" alignItems="center">
                <img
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
                />
              </Stack>
              {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                <CircularProgress size={14} sx={{ mx: 1 }} />
              ) : (
                <IconButton
                  onClick={() => handleRemove(img?.public_id)}
                  color="error"
                  sx={{ width: 30, height: 30, mx: 1 }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </Stack>
          ))}
        </Stack>
      )}
    </div>
  );
};

FileUploadCustom.propTypes = {
  title: PropTypes.string,
  uploadUrl: PropTypes.string,
  deleteUrl: PropTypes.string,
  setImagesPreview: PropTypes.func,
  imagesPreview: PropTypes.any,
  isMultiple: PropTypes.bool,
};
