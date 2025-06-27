import axios from 'axios';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useDropzone } from 'react-dropzone';
import { m, AnimatePresence } from 'framer-motion';
import { Draggable, Droppable, DragDropContext } from 'react-beautiful-dnd';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Button, CircularProgress } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { activeSnack } from 'src/server/store/common';

import Iconify from 'src/components/iconify';
import { varFade } from 'src/components/animate';

import ImageDeleteError from './ImageDeleteError';
import RejectionFiles from './errors-rejection-files';
import { del, TOKEN_PREFIX, RESOURCE_BASE_URL, RESOURCE_DELETE_URL } from '../../server/api/http';
// ----------------------------------------------------------------------

export default function FileUpload({
  imagesPreview,
  setImagesPreview,
  extraFunction,
  setSelectedFile,
  selectedFile,
  autoWidth,
  single,
  handleClose,
  updateExcel,
}) {
  const dispatch = useDispatch();
  const { token } = useGetToken(TOKEN_PREFIX);
  const [uploadMessage, setUploadMessage] = useState('');

  const uploadBaseUrl = updateExcel
    ? `${RESOURCE_BASE_URL}/product/admin/update/bulk`
    : `${RESOURCE_BASE_URL}/product/admin/upload/bulk`;
  //  updateExcel
  //   ? `${OPERATION_BASE_URL}/product/admin/update/bulk`
  //   : `${OPERATION_BASE_URL}/product/admin/upload/bulk`;
  const imageSize = 2;
  function bytesToSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)), 10);
    if (bytes === 0) return '0 Byte';
    return {
      size: `${Math.round(bytes / 1024 ** i, 2)} ${sizes[i]}`,
      sizeInKb: Math.round(bytes / 1024),
    };
  }
  const [fileSizeIssue, setFileSizeIssue] = useState('');
  const [deleteErrorPopup, setDeleteErrorPopup] = useState({
    status: false,
    imageId: '',
  });
  const [uploadLoad, setUploadLoad] = useState(false);
  const [deleteLoad, setDeleteLoad] = useState({
    status: false,
    id: '',
  });

  const handleFileSelect = (acceptedFiles) => {
    setUploadLoad(true);
    const selectedFiles = acceptedFiles;

    const { size, sizeInKb } = bytesToSize(selectedFiles[0]?.size);

    if (sizeInKb >= imageSize * 1024) {
      setFileSizeIssue(`${size} file size is too large - Max Limit ${imageSize}MB`);
    } else {
      setFileSizeIssue('');
      uploadingImage(selectedFiles);
    }

    setUploadLoad(false);
  };

  const uploadingImage = (imageFile) => {
    const a = imageFile[0];
    const formData = new FormData();
    // formData.append('file', imageFile);
    formData.append('file', a, a.name);

    setUploadLoad(true);

    axios
      .post(uploadBaseUrl, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        // console.log(res?.data?.message);
        setUploadMessage(res?.data?.message);

        // show responsce
        setUploadLoad(false);
        setSelectedFile(imageFile);

        dispatch(activeSnack({ type: 'success', message: 'Uploaded SuccessFully' }));
        // handleClose();
      })
      .catch((error) => {
        setUploadLoad(false);
        dispatch(activeSnack({ type: 'error', message: 'FileUpload Fail' }));
      });
    // imageFile.forEach((item) => {
    //   const reader = new FileReader();
    //   reader.onload = async () => {
    //     if (reader.readyState === 2) {
    //       try {
    //         setUploadLoad(true);

    //         const res = await post(uploadBaseUrl, { file: reader.result }, {}, 'operation');
    //         console.log('img', res);
    //         if (res) {
    //           setImagesPreview([...(imagesPreview || []), res]);
    //           dispatch(activeSnack({ type: 'success', message: 'Uploaded SuccessFully' }));
    //           setUploadLoad(false);
    //         }
    //       } catch (error) {
    //         console.log(error);

    //         setUploadLoad(false);
    //         dispatch(activeSnack({ type: 'error', message: 'FileUpload Fail' }));
    //       }
    //     }
    //   };
    //   reader.readAsDataURL(item);
    // });
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
    multiple: true,
    onDrop: handleFileSelect,
  });

  const hasFiles = !!imagesPreview && !!imagesPreview.length;

  const hasError = isDragReject;

  const handleRemove = async (id) => {
    try {
      setDeleteLoad({
        status: true,
        id,
      });
      const res = await del(`${RESOURCE_DELETE_URL}/${id}`, {}, 'resource');

      console.log(res);

      if (res?.isSuccess) {
        setImagesPreview(imagesPreview?.filter((img) => img.public_id !== id));
        dispatch(activeSnack({ type: 'success', message: 'Image removed' }));
      } else {
        dispatch(activeSnack({ type: 'error', message: 'Image delete fail, try again' }));
      }

      if (res?.status === 2001 && res?.message === 'File not found!') {
        setDeleteErrorPopup({
          status: true,
          imageId: id,
        });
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

  const onDragEnd = (result) => {
    const { destination, source } = result;

    if (!destination) return;

    const updatedProjects = Array.from(imagesPreview);
    const [movedChip] = updatedProjects.splice(source.index, 1);
    updatedProjects.splice(destination.index, 0, movedChip);

    setImagesPreview(updatedProjects);
  };

  const handleDeleteFromLocal = () => {
    setImagesPreview(imagesPreview?.filter((img) => img.public_id !== deleteErrorPopup?.imageId));
    setDeleteErrorPopup({
      status: false,
      imageId: '',
    });
  };

  return (
    <Stack>
      {deleteErrorPopup?.status && (
        <ImageDeleteError
          setOpen={setDeleteErrorPopup}
          open={deleteErrorPopup}
          handleDeleteFromLocal={handleDeleteFromLocal}
        />
      )}
      <Stack
        spacing={2}
        sx={{
          mt: single && 0,
          width: 1,
          position: 'relative',
          // justifyContent: 'center',
          display: 'flex',
          flexWrap: 'wrap',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {hasFiles && (
          <Stack
            spacing={2}
            sx={{
              my: single ? 0 : 3,
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'start',
            }}
          >
            <AnimatePresence initial={false}>
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="droppable-chips">
                  {(provided) => (
                    <Stack
                      direction="row"
                      spacing={1}
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{ flexWrap: 'wrap' }}
                    >
                      {imagesPreview?.map((img, key) => (
                        <Draggable key={img.public_id} draggableId={img.public_id} index={key}>
                          {(dragProvided) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                            >
                              <Stack
                                key={key}
                                component={m.div}
                                {...varFade().inUp}
                                spacing={2}
                                direction="row"
                                alignItems="center"
                                sx={{
                                  my: single ? 0 : 1,
                                  py: 1,
                                  px: 1.5,
                                  // width: '180px',
                                  width: autoWidth ? 'auto' : '180px',
                                  height: autoWidth ? '193px' : '180px',
                                  position: 'relative',
                                  borderRadius: 1,
                                  backgroundColor: '#f7f7f8',
                                }}
                              >
                                <Button
                                  onClick={() =>
                                    extraFunction({
                                      imgData: img,
                                      status: true,
                                    })
                                  }
                                  color="inherit"
                                  sx={{
                                    // width: '180px',
                                    width: autoWidth ? 'auto' : '180px',

                                    height: autoWidth ? '193px' : '180px',
                                    backgroundColor: 'transparent',
                                    '&:hover': { backgroundColor: 'transparent' },
                                  }}
                                >
                                  <img
                                    alt={img?.public_id}
                                    src={img?.url}
                                    // todo
                                    style={{
                                      width: '100%',
                                      height: '100%',
                                      objectFit: 'contain',
                                      borderRadius: '15px',
                                      filter:
                                        deleteLoad?.status && deleteLoad?.id === img?.public_id
                                          ? 'grayscale(1)'
                                          : 'none',
                                    }}
                                  />
                                </Button>
                                <Stack
                                  sx={{
                                    position: 'absolute',
                                    top: -8,
                                    right: -8,
                                    backgroundColor: 'rgba(0, 0, 0, 0.48)',
                                    height: '25px',
                                    width: '25px',
                                    borderRadius: '50%',
                                  }}
                                  alignItems="center"
                                  justifyContent="center"
                                >
                                  {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                                    <CircularProgress size={14} sx={{ mx: 1 }} />
                                  ) : (
                                    <IconButton
                                      onClick={() => handleRemove(img?.public_id)}
                                      sx={{
                                        color: '#fff',
                                        backdropFilter: 'blur( 4px )',
                                        backgroundColor: 'rgba(0, 0, 0, 0.48)',
                                        '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.48)' },
                                      }}
                                      size="small"
                                    >
                                      <Iconify icon="mingcute:close-line" width={16} />
                                    </IconButton>
                                  )}
                                </Stack>
                              </Stack>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </Stack>
                  )}
                </Droppable>
              </DragDropContext>
            </AnimatePresence>
          </Stack>
        )}

        {selectedFile[0] ? (
          <Box
            sx={{ height: autoWidth ? '193px' : '180px' }}
            // sx={{
            //   p: 5,
            //   width: autoWidth ? 'auto' : '180px',
            //   height: autoWidth ? '193px' : '180px',
            //   outline: 'none',
            //   borderRadius: 1,
            //   cursor: 'pointer',
            //   overflow: 'hidden',
            //   position: 'relative',
            //   bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
            //   border: (theme) => `1px dashed ${alpha(theme.palette.grey[500], 0.2)}`,
            //   transition: (theme) => theme.transitions.create(['opacity', 'padding']),
            //   '&:hover': {
            //     opacity: 0.72,
            //   },
            // }}
          >
            <Stack
              height="100%"
              spacing={3}
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
            >
              <Stack alignItems="center" flexDirection="row" justifyContent="center">
                <ErrorOutlineIcon sx={{ marginRight: '5px', color: '#697077', fontSize: '15px' }} />
                <Typography
                  variant="caption"
                  color="#697077"
                  justifyContent="center"
                  alignItems="center"
                  mt={0.2}
                >
                  {uploadMessage}
                </Typography>
              </Stack>
            </Stack>
          </Box>
        ) : (
          <Box
            {...getRootProps()}
            sx={{
              p: 5,
              width: autoWidth ? 'auto' : '180px',
              height: autoWidth ? '193px' : '180px',
              outline: 'none',
              borderRadius: 1,
              cursor: 'pointer',
              overflow: 'hidden',
              position: 'relative',
              bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
              border: (theme) => `1px dashed ${alpha(theme.palette.grey[500], 0.2)}`,
              transition: (theme) => theme.transitions.create(['opacity', 'padding']),
              '&:hover': {
                opacity: 0.72,
              },
              ...(isDragActive && {
                opacity: 0.72,
              }),
              // ...(disabled && {
              //   opacity: 0.48,
              //   pointerEvents: 'none',
              // }),
              ...(hasError && {
                color: 'error.main',
                borderColor: 'error.main',
                bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
              }),
            }}
          >
            <input type="file" accept=".xlsx, .xls" {...getInputProps()} />

            <Stack
              height="100%"
              spacing={3}
              alignItems="center"
              justifyContent="center"
              flexWrap="wrap"
            >
              <Stack spacing={0.5} alignItems="center" sx={{ color: 'text.disabled' }}>
                <Iconify icon="eva:cloud-upload-fill" width={40} />
                <Typography variant="body2" textAlign="center">
                  Drop files or click to browse
                </Typography>
                {uploadLoad && <CircularProgress size={14} sx={{ mx: 1 }} />}
              </Stack>
            </Stack>
          </Box>
        )}

        <RejectionFiles fileRejections={fileRejections} />
      </Stack>

      <Typography variant="caption" color="red">
        {fileSizeIssue}
      </Typography>
    </Stack>
  );
}

FileUpload.propTypes = {
  imagesPreview: PropTypes.any,
  setImagesPreview: PropTypes.any,
  extraFunction: PropTypes.any,
  autoWidth: PropTypes.any,
  single: PropTypes.bool,
  selectedFile: PropTypes.any,
  setSelectedFile: PropTypes.any,
  handleClose: PropTypes.any,
  updateExcel: PropTypes.string,
};
