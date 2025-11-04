import axios from 'axios';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useDropzone } from 'react-dropzone';
// eslint-disable-next-line import/no-extraneous-dependencies
import { HTML5Backend } from 'react-dnd-html5-backend';
// eslint-disable-next-line import/no-extraneous-dependencies
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Chip,
  Grid,
  Stack,
  Button,
  IconButton,
  Typography,
  CircularProgress,
} from '@mui/material';

import { useGetToken } from 'src/hooks/useHandleSessions';

import { fData } from 'src/utils/format-number';

import download from 'src/assets/other/download.png';

import Iconify from '../iconify';
import { RHFUploadAvatar } from '../hook-form';
import ImageDeleteError from './ImageDeleteError';
import { activeSnack } from '../../server/store/common';
import { post, TOKEN_PREFIX, backendEndUrl } from '../../server/api/http';

export const ResourceFileUpload = ({
  title,
  uploadUrl,
  deleteUrl,
  setImagesPreview,
  imagesPreview,
  isMultiple,
  theme,
  onChangeUpdate,
  isUpdate,
  isNoPreview,
  type,
  bannerTab,
  isSection,
  isResource,
}) => {
  const dispatch = useDispatch();
  const uploadBaseUrl = `${backendEndUrl}resources/v2/admin/upload`;
  const deleteDefaultUrl = deleteUrl || '/file/admin/delete';
  const imageSize = isResource ? 500 : 2;
  const { token } = useGetToken(TOKEN_PREFIX);

  const [fileSizeIssue, setFileSizeIssue] = useState('');
  const [deleteLoad, setDeleteLoad] = useState({
    status: false,
    id: '',
  });
  const [uploadLoad, setUploadLoad] = useState(false);
  const [imageUploading, setImageUploading] = useState({ num: 0 });

  const [deleteErrorPopup, setDeleteErrorPopup] = useState({
    status: false,
    imageId: '',
  });

  const handleDeleteFromLocal = () => {
    setImagesPreview(imagesPreview?.filter((img) => img.public_id !== deleteErrorPopup?.imageId));
    setDeleteErrorPopup({
      status: false,
      imageId: '',
    });
    if (isUpdate && onChangeUpdate) {
      onChangeUpdate(deleteErrorPopup?.imageId, 'remove');
    }
  };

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

  // Function to handle file selection
  // const handleFileSelect = (acceptedFiles) => {
  //   setUploadLoad(true);

  //   const files = acceptedFiles;

  //   const { size, sizeInKb } = bytesToSize(files[0]?.size);

  //   if (sizeInKb >= imageSize * 1024) {
  //     setFileSizeIssue(`${size} file size is too large - Max Limit ${imageSize}MB`);
  //   } else {
  //     setFileSizeIssue('');
  //     uploadingImage(files);
  //   }

  //   setUploadLoad(false);
  // };

  const onChangeImageHandler = (files) => {
    setUploadLoad(true);
    setImageUploading({ ...imageUploading, num: 10 });

    if (!files || files.length === 0) {
      setUploadLoad(false);
      setImageUploading({ ...imageUploading, num: 0 });
      return;
    }

    const { size, sizeInKb } = bytesToSize(files[0]?.size);

    if (sizeInKb >= imageSize * 1024) {
      setFileSizeIssue(`${size} file size is too large - Max Limit ${imageSize}MB`);
      setUploadLoad(false);
      setImageUploading({ ...imageUploading, num: 0 });
    } else {
      setFileSizeIssue('');
      Array.from(files).forEach((file) => {
        const formData = new FormData();

        formData.append('file', file);
        // Debugging: Log the file and FormData content
        console.log('Appending file to FormData:', file, formData);

        // Assuming post is a function that makes an API request
        axios
          .post(uploadBaseUrl, formData, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((res) => {
            setImagesPreview((prevImages) => [...prevImages, res?.data]);
            setUploadLoad(false);
            setImageUploading({ ...imageUploading, num: 100 });
            if (onChangeUpdate) {
              onChangeUpdate(res?.public_id, 'add', res);
            }
          })
          .catch((error) => {
            setUploadLoad(false);
            setImageUploading({ ...imageUploading, num: 0 });
          });
      });
    }
  };

  // const uploadingImage = (files) => {
  //   files.forEach((file) => {
  //     const reader = new FileReader();
  //     reader.onload = async () => {
  //       if (reader.readyState === 2) {
  //         try {
  //           setUploadLoad(true);

  //           const res = await post(uploadBaseUrl, { file: reader.result });

  //           if (res) {
  //             setImagesPreview([...imagesPreview, res]);
  //             dispatch(activeSnack({ type: 'success', message: 'Uploaded SuccessFully' }));
  //             setUploadLoad(false);
  //           }
  //         } catch (error) {
  //           setUploadLoad(false);
  //           dispatch(activeSnack({ type: 'error', message: 'Upload Fail' }));
  //         }
  //       }
  //     };

  //     reader.readAsDataURL(file);
  //   });
  // };

  // Hook for handling file drop and selection
  const { getRootProps, getInputProps } = useDropzone({
    // accept: '.pdf', // Change the file extension based on your requirement
    multiple: false,
    onDrop: onChangeImageHandler,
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
        dispatch(activeSnack({ type: 'success', message: 'File removed successfully' }));
      }
      setDeleteLoad({
        status: false,
        id,
      });
      if (
        isUpdate &&
        onChangeUpdate &&
        res?.message !== `Error deleting file: ENOENT: no such file or directory, unlink '${id}'`
      ) {
        onChangeUpdate(id, 'remove');
      }
      if (
        res?.message === `Error deleting file: ENOENT: no such file or directory, unlink '${id}'`
      ) {
        setDeleteErrorPopup({
          status: true,
          imageId: id,
        });
      }
    } catch (error) {
      setDeleteLoad({
        status: false,
        id,
      });
      dispatch(activeSnack({ type: 'error', message: 'Image delete fail, try again' }));
    }
  };

  const handleDropNewFile = (file) => {
    onChangeImageHandler(file);
    theme?.handleDrop(file);
  };

  const extension = imagesPreview && imagesPreview[0]?.url?.split('.').pop().toLowerCase();
  const videoExtensions = 'mp4' || 'mkv';
  const imageExtensions = 'jpeg' || 'jpg' || 'png';

  const moveImage = (fromIndex, toIndex) => {
    const updatedImages = [...imagesPreview];
    const [movedImage] = updatedImages.splice(fromIndex, 1);
    updatedImages.splice(toIndex, 0, movedImage);
    setImagesPreview(updatedImages);
  };

  return (
    <div>
      {deleteErrorPopup?.status && (
        <ImageDeleteError
          setOpen={setDeleteErrorPopup}
          open={deleteErrorPopup}
          handleDeleteFromLocal={handleDeleteFromLocal}
        />
      )}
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

          {theme?.type === 'basic' && type !== 'banner' && (
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <Stack flexDirection="row" alignItems="center">
                {/* <Button variant="outlined" color="inherit" sx={{ color: 'gray' }}>
                  {title || 'Select File'}{' '}
                  {uploadLoad && <CircularProgress size={14} sx={{ mx: 1 }} />}
                </Button> */}
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<CloudUploadIcon />}
                  sx={{
                    border: '1px dashed #d3d3d3',
                    backgroundColor: '#919EAB33',
                    color: '#6b7280',
                    textTransform: 'none',
                    borderRadius: '8px',
                    fontSize: '12px',
                    padding: '5px 10px',
                    width: 180,
                    height: 48,
                    justifyContent: 'center',
                    '&:hover': {
                      backgroundColor: '#f3f4f6',
                      borderColor: '#c5c5c5',
                    },
                  }}
                >
                  {uploadLoad ? (
                    <CircularProgress size={18} sx={{ color: '#6b7280' }} />
                  ) : (
                    title || 'Upload file'
                  )}
                </Button>
                {fileSizeIssue && (
                  <Chip sx={{ mx: 1 }} label={fileSizeIssue} color="error" variant="outlined" />
                )}
              </Stack>
            </div>
          )}
        </>
      )}

      {theme?.type === 'basic' && imagesPreview?.length >= 1 && !isNoPreview && (
        <Stack flexDirection="row" alignItems="baseLine">
          {imagesPreview?.map((img, key) => (
            <>
              <Stack
                key={key}
                sx={{ mt: 3, width: '100%', backgroundColor: 'ThreeDFace', borderRadius: 1, p: 1 }}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                // mr={2}
              >
                {
                  // eslint-disable-next-line no-nested-ternary
                  extension === 'pdf' ? (
                    <Stack direction="row" alignItems="center">
                      <img
                        alt={img?.public_id}
                        src={download}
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
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', width: '90%' }}>
                        <Typography sx={{ fontSize: '12px' }}>{img?.url}</Typography>
                      </Box>
                    </Stack>
                  ) : // eslint-disable-next-line no-nested-ternary
                  extension === videoExtensions ? (
                    <Stack direction="row" alignItems="center">
                      <img
                        alt={img?.public_id}
                        src="/assets/icons/files/ic_video.svg"
                        style={{
                          // width: '60px',
                          // height: '50px',
                          width: '20px',
                          height: '20px',
                          objectFit: 'contain',
                          filter:
                            deleteLoad?.status && deleteLoad?.id === img?.public_id
                              ? 'grayscale(1)'
                              : 'none',
                        }}
                      />
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', width: '90%' }}>
                        <Typography sx={{ fontSize: '12px' }}>{img?.url}</Typography>
                      </Box>
                    </Stack>
                  ) : extension === imageExtensions ? (
                    <Stack direction="row" alignItems="center">
                      <img
                        alt={img?.public_id}
                        src={img?.url}
                        style={{
                          // width: '80px',
                          // height: '60px',
                          width: '20px',
                          height: '20px',
                          objectFit: 'contain',
                          filter:
                            deleteLoad?.status && deleteLoad?.id === img?.public_id
                              ? 'grayscale(1)'
                              : 'none',
                        }}
                      />
                    </Stack>
                  ) : (
                    <Stack direction="row" alignItems="center">
                      <img
                        alt={img?.public_id}
                        // src="/assets/icons/files/ic_document.svg"
                        src="/assets/icons/files/pdf.svg"
                        style={{
                          width: '20px',
                          height: '20px',
                          objectFit: 'contain',
                          marginRight: '10px',
                          filter:
                            deleteLoad?.status && deleteLoad?.id === img?.public_id
                              ? 'grayscale(1)'
                              : 'none',
                        }}
                      />
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', width: '90%' }}>
                        <Typography sx={{ fontSize: '12px' }}>{img?.url}</Typography>
                      </Box>
                    </Stack>
                  )
                }
                {/* {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                <CircularProgress size={14} sx={{ mx: 1 }} />
              ) : (
                <IconButton
                  onClick={() => handleRemove(img?.public_id)}
                  // color="error"
                  sx={{ width: 30, height: 30, mx: 1 }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )} */}
              </Stack>

              {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                <CircularProgress size={14} sx={{ mx: 1 }} />
              ) : (
                <IconButton
                  onClick={() => handleRemove(img?.public_id)}
                  // color="error"
                  sx={{ width: 30, height: 30, mx: 1 }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </>
          ))}
        </Stack>
      )}

      {theme?.type === 'basic' && type === 'banner' && (
        <>
          <DndProvider backend={HTML5Backend}>
            <Grid item container spacing={2}>
              {imagesPreview?.map((img, index) => (
                <BannerImageComponent
                  key={img.public_id}
                  index={index}
                  moveImage={moveImage}
                  img={img}
                  handleRemove={handleRemove}
                  deleteLoad={deleteLoad}
                  bannerTab={bannerTab}
                />
                // <Grid item md={bannerTab === 'mobile' ? 4 : 6} key={key}>
                //   <Stack position="relative">
                //     <img
                //       alt={img?.public_id}
                //       src={img?.url}
                //       style={{
                //         aspectRatio: bannerTab === 'mobile' ? 1 / 1 : 16 / 9,
                //         objectFit: 'cover',
                //         borderRadius: 10,
                //         filter:
                //           deleteLoad?.status && deleteLoad?.id === img?.public_id
                //             ? 'grayscale(1)'
                //             : 'none',
                //       }}
                //     />
                //     {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
                //       <CircularProgress size={14} sx={{ mx: 1 }} />
                //     ) : (
                //       <Box position="absolute" right={0} top={5}>
                //         <IconButton
                //           onClick={() => handleRemove(img?.public_id)}
                //           sx={{ width: 30, height: 30, mx: 1, backgroundColor: '#DFE3E8' }}
                //         >
                //           <DeleteIcon fontSize="small" color="error" />
                //         </IconButton>
                //       </Box>
                //     )}
                //   </Stack>
                // </Grid>
              ))}
            </Grid>
          </DndProvider>
          <Stack
            mt={3}
            sx={{
              backgroundColor: '#DFE3E8',
              borderRadius: 2,
              width: bannerTab === 'mobile' ? '33%' : '50%',
              p: 6,
            }}
          >
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <Stack
                direction="column"
                alignItems="center"
                sx={{
                  cursor: 'pointer',
                }}
              >
                <Iconify icon="ri:upload-cloud-2-line" sx={{ width: 50, height: 50 }} />
                <Typography textAlign="center" variant="subtitle1" py={1}>
                  Click or drop Images here to upload
                </Typography>
                {!isSection && (
                  <Typography textAlign="center" variant="body2" color="#637381" pb={1}>
                    {bannerTab === 'mobile'
                      ? 'Upload images with a 1:1 aspect ratio'
                      : 'Upload images with a 16:5 aspect ratio'}
                  </Typography>
                )}

                <Button variant="contained" color="inherit" size="small">
                  {title || 'Upload Image'}{' '}
                  {uploadLoad && <CircularProgress size={14} sx={{ mx: 1 }} />}
                </Button>
                {fileSizeIssue && (
                  <Chip sx={{ mx: 1 }} label={fileSizeIssue} color="error" variant="outlined" />
                )}
              </Stack>
            </div>
          </Stack>
        </>
      )}
    </div>
  );
};

ResourceFileUpload.propTypes = {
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
  isNoPreview: PropTypes.any,
  type: PropTypes.any,
  bannerTab: PropTypes.any,
  isSection: PropTypes.any,
  isResource: PropTypes.any,
};

ResourceFileUpload.defaultProps = {
  theme: {
    type: 'basic',
  },
};

export const BannerImageComponent = ({
  bannerTab,
  img,
  deleteLoad,
  handleRemove,
  index,
  moveImage,
}) => {
  const ItemType = 'IMAGE';

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { index }, // Pass the current index
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveImage(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });
  return (
    <Grid item md={bannerTab === 'mobile' ? 4 : 6}>
      <Stack position="relative">
        <img
          ref={(node) => drag(drop(node))}
          alt={img?.public_id}
          src={img?.url}
          style={{
            aspectRatio: bannerTab === 'mobile' ? 1 / 1 : 16 / 9,
            objectFit: 'cover',
            borderRadius: 10,
            cursor: 'grab',
            opacity: isDragging ? 0.5 : 1,
            filter:
              deleteLoad?.status && deleteLoad?.id === img?.public_id ? 'grayscale(1)' : 'none',
          }}
        />
        {deleteLoad?.status && deleteLoad?.id === img?.public_id ? (
          <CircularProgress size={14} sx={{ mx: 1 }} />
        ) : (
          <Box position="absolute" right={0} top={5}>
            <IconButton
              onClick={() => handleRemove(img?.public_id)}
              sx={{ width: 30, height: 30, mx: 1, backgroundColor: '#DFE3E8' }}
            >
              <DeleteIcon fontSize="small" color="error" />
            </IconButton>
          </Box>
        )}
      </Stack>
    </Grid>
  );
};

BannerImageComponent.propTypes = {
  bannerTab: PropTypes.any,
  img: PropTypes.any,
  deleteLoad: PropTypes.any,
  handleRemove: PropTypes.any,
  moveImage: PropTypes.any,
  index: PropTypes.any,
};
