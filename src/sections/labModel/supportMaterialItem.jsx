import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
// import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import PlayCircleRoundedIcon from '@mui/icons-material/PlayCircleRounded';
import TextSnippetRoundedIcon from '@mui/icons-material/TextSnippetRounded';
// import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { Button, Tooltip } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';

import { deleteSupportMaterial } from 'src/server/api/supportMaterial';

import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import SupportMaterialEditForm from './EditSupportMaterial';

// ----------------------------------------------------------------------

export default function SupportMaterialItem({ material, onDelete, sx, ...other }) {
  const smUp = useResponsive('up', 'sm');

  const popover = usePopover();
  const dispatch = useDispatch();

  const details = useBoolean();
  const confirm = useBoolean();

  const [isUpdateMaterial, setIsUpdateMaterial] = useState({
    status: false,
    data: {},
  });

  const handleEditMaterial = () => {
    setIsUpdateMaterial({
      status: true,
      data: material,
    });
  };

  const handleDelete = () => {
    const credentials = {
      dispatch,
      supportMaterialId: material?._id,
    };
    dispatch(deleteSupportMaterial(credentials));
    confirm.onFalse();
  };

  const renderAction = (
    <Box
      sx={{
        top: 0,
        right: 8,
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        ...(smUp && {
          flexShrink: 0,
          position: 'unset',
        }),
      }}
    >
      {material && material?.pdf_url?.length > 0 && material?.pdf_url?.[0]?._id && (
        <Tooltip title="PDF available, view pdf">
          <a
            href={material?.pdf_url?.[0]?.url}
            target="_blank"
            rel="noreferrer"
            download={material?.pdf_url?.[0]?.url}
          >
            <TextSnippetRoundedIcon
              sx={{ mr: 1.5, cursor: 'pointer' }}
              fontSize="medium"
              color="warning"
            />
          </a>
        </Tooltip>
      )}
      {material && material?.video_url?.length > 0 && material?.video_url?.[0]?._id && (
        <Tooltip title="Video available">
          <a
            href={`https://www.youtube.com/watch?v=${material?.video_url?.[0]?.url}`}
            target="_blank"
            rel="noreferrer"
            download={material?.video_url?.[0]?.url}
          >
            <PlayCircleRoundedIcon
              sx={{ cursor: 'pointer', mr: 1.5 }}
              fontSize="medium"
              color="error"
            />
          </a>
        </Tooltip>
      )}

      <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>
    </Box>
  );

  const renderText = (
    <ListItemText
      onClick={details.onTrue}
      primary={material?.title}
      secondary={material?.description}
      primaryTypographyProps={{
        noWrap: true,
        typography: 'subtitle2',
      }}
      secondaryTypographyProps={{
        mt: 0.5,
        component: 'span',
        alignItems: 'center',
        typography: 'caption',
        color: 'text.disabled',
        display: 'inline-flex',
      }}
    />
  );

  // const renderAvatar = (
  //   <AvatarGroup
  //     max={3}
  //     sx={{
  //       [`& .${avatarGroupClasses.avatar}`]: {
  //         width: 24,
  //         height: 24,
  //         '&:first-of-type': {
  //           fontSize: 12,
  //         },
  //       },
  //     }}
  //   >
  //     {material.shared?.map((person) => (
  //       <Avatar key={person.id} alt={person.name} src={person.avatarUrl} />
  //     ))}
  //   </AvatarGroup>
  // );

  return (
    <>
      <Stack
        component={Paper}
        variant="outlined"
        spacing={1}
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'unset', sm: 'center' }}
        sx={{
          borderRadius: 2,
          bgcolor: 'unset',
          cursor: 'pointer',
          position: 'relative',
          p: { xs: 2.5, sm: 2 },
          '&:hover': {
            bgcolor: 'background.paper',
            boxShadow: (theme) => theme.customShadows.z20,
          },
          ...sx,
        }}
        {...other}
      >
        {renderText}

        {renderAction}
      </Stack>
      {isUpdateMaterial?.status && (
        <SupportMaterialEditForm
          isUpdateMaterial={isUpdateMaterial}
          setIsUpdateMaterial={setIsUpdateMaterial}
        />
      )}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem
          onClick={() => {
            popover.onClose();
            handleEditMaterial();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            popover.onClose();
            confirm.onTrue();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={`Are you sure want to delete '${material?.title}' ?`}
        action={
          <Button variant="contained" color="error" onClick={handleDelete}>
            Delete
          </Button>
        }
      />
    </>
  );
}

SupportMaterialItem.propTypes = {
  material: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  onDelete: PropTypes.func,
  sx: PropTypes.object,
};
