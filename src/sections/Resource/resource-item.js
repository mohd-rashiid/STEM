import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
// import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import LaunchIcon from '@mui/icons-material/Launch';
// import ListItemText from '@mui/material/ListItemText';
import DownloadIcon from '@mui/icons-material/Download';
import AttachmentIcon from '@mui/icons-material/Attachment';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { UseDownloadPdf } from 'src/hooks/use-download-pdf';
// import { UseDownloadImage } from 'src/hooks/use-download-image';

// import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
// ----------------------------------------------------------------------

export default function ResourceItem({
  folder,
  selected,
  onSelect,
  onDeleteRow,
  onEditRow,
  sx,
  ...other
}) {
  const checkbox = useBoolean();

  const popover = usePopover();

  const confirm = useBoolean();

  // const details = useBoolean();

  const { role } = useGetRoles();

  // const handleDownload = (fileUrl, fileType, fileName) => {
  //   popover.onClose();
  //   if (fileType === 'pdf') {
  //     UseDownloadPdf(fileUrl, fileName);
  //   }
  //   if (fileType === 'image') {
  //     UseDownloadImage(fileUrl, fileName);
  //   }
  // };

  const renderAction = (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        top: 8,
        right: 8,
        position: 'absolute',
      }}
    >
      {/* <Checkbox
        color="warning"
        icon={<Iconify icon="eva:star-outline" />}
        checkedIcon={<Iconify icon="eva:star-fill" />}
        checked={favorite.value}
        onChange={favorite.onToggle}
      /> */}
      {/* {folder?.is_external_url && (
          <a href={folder?.external_url} target="_blank" rel="noreferrer">
            <LaunchIcon fontSize="small" sx={{color:'black'}} />{' '}
          </a>
      )} */}
      {role === 'super_admin' ? (
        <>
          {folder?.is_external_url && (
            <Tooltip title="View">
              <a href={folder?.external_url} target="_blank" rel="noreferrer">
                <LaunchIcon fontSize="medium" sx={{ color: 'black', mt: 0.5 }} />{' '}
              </a>
            </Tooltip>
          )}
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </>
      ) : (
        <Tooltip title={folder?.is_external_url ? 'View' : 'Download'}>
          {folder?.is_external_url ? (
            <a href={folder?.external_url} target="_blank" rel="noreferrer">
              <LaunchIcon fontSize="medium" sx={{ color: 'black', mr: 1, mt: 1 }} />{' '}
            </a>
          ) : (
            <a
              href={folder?.file_url?.url}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'none', color: 'black' }}
            >
              <IconButton
                color="inherit"
                // onClick={() =>
                //   handleDownload(folder?.file_url?.url, folder?.file_type, folder?.title)
                // }
              >
                <Iconify icon="material-symbols:download-sharp" sx={{ width: 30, height: 30 }} />
              </IconButton>
            </a>
          )}
        </Tooltip>
      )}
    </Stack>
  );

  const renderIcon = (
    // (checkbox.value || selected) && onSelect ? (
    //   <Checkbox
    //     size="medium"
    //     checked={selected}
    //     onClick={onSelect}
    //     icon={<Iconify icon="eva:radio-button-off-fill" />}
    //     checkedIcon={<Iconify icon="eva:checkmark-circle-2-fill" />}
    //     sx={{ p: 0.75 }}
    //   />
    // ) : (
    // );
    <>
      {folder?.file_type === 'video' && (
        <a href={folder?.file_url?.url} target="_blank" rel="noreferrer">
          <Box
            component="img"
            src="/assets/icons/files/ic_video.svg"
            sx={{ width: 36, height: 36 }}
          />
        </a>
      )}
      {folder?.file_type === 'pdf' && (
        <a href={folder?.file_url?.url} target="_blank" rel="noreferrer">
          <Box
            component="img"
            src="/assets/icons/files/ic_pdf.svg"
            sx={{ width: 36, height: 36 }}
          />
        </a>
      )}
      {folder?.file_type === 'image' && (
        <a href={folder?.file_url?.url} target="_blank" rel="noreferrer">
          <Box
            component="img"
            src="/assets/icons/files/ic_img.svg"
            sx={{ width: 36, height: 36 }}
          />
        </a>
      )}
      {folder?.file_type === 'audio' && (
        <a href={folder?.file_url?.url} target="_blank" rel="noreferrer">
          <Box
            component="img"
            src="/assets/icons/files/ic_audio.svg"
            sx={{ width: 36, height: 36 }}
          />
        </a>
      )}
      {folder?.file_type === 'general' && (
        <a href={folder?.file_url?.url} target="_blank" rel="noreferrer">
          <Box
            component="img"
            src="/assets/icons/files/ic_document.svg"
            sx={{ width: 36, height: 36 }}
          />
        </a>
      )}
      {!folder?.file_type && (
        <Tooltip title={folder?.external_url}>
          {folder?.external_url ? (
            <a href={folder?.external_url} target="_blank" rel="noreferrer">
              <AttachmentIcon sx={{ width: 36, height: 36, color: '#3F51B5' }} />
              {/* <Box
                component="img"
                src="/assets/icons/files/ic_folder.svg"
                sx={{ width: 36, height: 36 }}
              /> */}
            </a>
          ) : (
            <AttachmentIcon sx={{ width: 36, height: 36, color: '#3F51B5' }} />
            // <Box
            //   component="img"
            //   src="/assets/icons/files/ic_folder.svg"
            //   sx={{ width: 36, height: 36 }}
            // />
          )}
        </Tooltip>
      )}
    </>
  );

  const renderText = (
    <>
      <TextMaxLine variant="subtitle1" line={2}>
        {folder.title}
      </TextMaxLine>
      {/* <ListItemText
        onClick={details.onTrue}
        primary={folder.title}
          secondary={
            <>
              <Box
                component="span"
                sx={{
                  mx: 0.75,
                  width: 2,
                  height: 2,
                  borderRadius: '50%',
                  bgcolor: 'currentColor',
                }}
              />
              {folder.description}
            </>
          }
        primaryTypographyProps={{
          noWrap: true,
          typography: 'subtitle1',
        }}
        secondaryTypographyProps={{
          mt: 0.5,
          component: 'span',
          alignItems: 'center',
          typography: 'caption',
          color: 'text.disabled',
          display: 'inline-flex',
        }}
      /> */}
      {/* {folder?.is_external_url && (
        <Stack direction="row" justifyContent="end" width="100%">
          <Label variant="filled" color="warning">
            External
          </Label>
        </Stack>
      )} */}
    </>
    // <>
    // <Typography variant='subtitle1'>{folder.title}</Typography>
    // <Typography variant='caption'>{folder.description}</Typography>
    // </>
  );

  const renderAvatar = (
    <AvatarGroup
      max={3}
      sx={{
        [`& .${avatarGroupClasses.avatar}`]: {
          width: 24,
          height: 24,
          '&:first-of-type': {
            fontSize: 12,
          },
        },
      }}
    >
      {folder.shared?.map((person) => (
        <Avatar key={person.id} alt={person.name} src={person.avatarUrl} />
      ))}
    </AvatarGroup>
  );

  return (
    <>
      <Stack
        component={Paper}
        variant="outlined"
        spacing={1}
        alignItems="flex-start"
        sx={{
          p: 2.5,
          maxWidth: 222,
          borderRadius: 2,
          bgcolor: 'unset',
          cursor: 'pointer',
          position: 'relative',
          ...((checkbox.value || selected) && {
            bgcolor: 'background.paper',
            boxShadow: (theme) => theme.customShadows.z20,
          }),
          ...sx,
        }}
        {...other}
      >
        <Box onMouseEnter={checkbox.onTrue} onMouseLeave={checkbox.onFalse}>
          {renderIcon}
        </Box>

        {renderAction}

        {renderText}

        {!!folder?.shared?.length && renderAvatar}
      </Stack>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        {!folder?.is_external_url && (
          <a
            href={folder?.file_url?.url}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none', color: 'black' }}
          >
            <MenuItem
            // onClick={() => handleDownload(folder?.file_url?.url, folder?.file_type, folder?.title)}
            >
              <DownloadIcon />
              Download
            </MenuItem>
          </a>
        )}

        <MenuItem
          onClick={() => {
            popover.onClose();
            onEditRow();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            onDeleteRow();
            popover.onClose();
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
        content="Are you sure want to delete?"
        action={
          <Button variant="contained" color="error">
            Delete
          </Button>
        }
      />
    </>
  );
}

ResourceItem.propTypes = {
  folder: PropTypes.object,
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelect: PropTypes.func,
  selected: PropTypes.bool,
  sx: PropTypes.object,
};
