import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import LaunchIcon from '@mui/icons-material/Launch';
import DownloadIcon from '@mui/icons-material/Download';
import { Link, Tooltip, Typography } from '@mui/material';
import AttachmentIcon from '@mui/icons-material/Attachment';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

export default function ResourceItem({
  folder,
  selected,
  onSelect,
  onDeleteRow,
  onEditRow,
  sx,
  isDeleteAllowed,
  isUpdateAllowed,
  ...other
}) {
  const checkbox = useBoolean();
  const popover = usePopover();
  const confirm = useBoolean();
  const { role } = useGetRoles();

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
      {role === 'super_admin' || role === 'member' ? (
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
            <Link
              href={folder?.external_url}
              target="_blank"
              rel="noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'underline',
                color: '#1A447B',
                fontSize: '12px',
                fontWeight: 400,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              <Typography
                component="span"
                sx={{ marginRight: 1, mt: 1, textDecoration: 'inherit' }}
              >
                Open Link
              </Typography>
              <LaunchIcon fontSize="medium" sx={{ mt: 1, color: '#637381' }} />
            </Link>
          ) : (
            <a
              href={folder?.file_url?.url}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'none', color: 'black' }}
            >
              <IconButton
                color="inherit"
                sx={{
                  backgroundColor: '#F0F6FF',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.08)', // Slightly darker on hover
                  },
                }}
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
            </a>
          ) : (
            <AttachmentIcon sx={{ width: 36, height: 36, color: '#3F51B5' }} />
          )}
        </Tooltip>
      )}
    </>
  );

  const renderText = (
    <TextMaxLine variant="subtitle1" line={2}>
      {folder.title}
    </TextMaxLine>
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
          bgcolor: '#FFFFFF',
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
            <MenuItem>
              <DownloadIcon />
              Download
            </MenuItem>
          </a>
        )}

        <Tooltip title={isUpdateAllowed ? 'Edit' : "You don't have permission"}>
          <span>
            <MenuItem
              disabled={!isUpdateAllowed}
              onClick={() => {
                popover.onClose();
                onEditRow();
              }}
            >
              <Iconify icon="solar:pen-bold" />
              Edit
            </MenuItem>
          </span>
        </Tooltip>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Tooltip title={isDeleteAllowed ? 'Delete' : "You don't have permission"}>
          <span>
            <MenuItem
              disabled={!isDeleteAllowed}
              onClick={() => {
                onDeleteRow();
                popover.onClose();
              }}
              sx={{ color: 'error.main' }}
            >
              <Iconify icon="solar:trash-bin-trash-bold" />
              Delete
            </MenuItem>
          </span>
        </Tooltip>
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
  isDeleteAllowed: PropTypes.object,
  isUpdateAllowed: PropTypes.object,
};
