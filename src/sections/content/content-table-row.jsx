import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import parse from 'html-react-parser';
import { useDispatch } from 'react-redux';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PlayCircleRoundedIcon from '@mui/icons-material/PlayCircleRounded';
import TextSnippetRoundedIcon from '@mui/icons-material/TextSnippetRounded';
import { Box, Stack, Tooltip, Typography, CircularProgress } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

// import { useNavigate } from 'react-router';

// import { paths } from 'src/routes/routes/paths';

// import { fDate, fTime } from 'src/utils/format-time';

import { deleteContent } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import Label from 'src/components/label/label';
import TextMaxLine from 'src/components/text-max-line';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function ContentTableRow({
  row,
  selected,
  onSelectRow,
  onViewRow,
  onEditRow,
  onDeleteRow,
  loading,
  colSpan,
  handleEditClick,
  index,
  page,
  rowsPerPage,
}) {
  const { title, description, pdf_url, video_url, training_pdf_url, _id, is_free } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  // const navigate = useNavigate();
  console.log(role);

  const handleDeleteConfirmClick = (id) => {
    const credentials = {
      ContentId: id,
      dispatch,
    };
    console.log(id);

    dispatch(deleteContent(credentials));
    confirm.onFalse();
  };
  // const handleViewClick = (id) => {
  //   navigate(paths.dashboard.course_view(id), {
  //     state: id,
  //   });
  //   // handleCloseMenu();
  // };

  // const handleToggle = (e, value) => {
  //   const UpdateCredentials = {
  //     state: {
  //       ...row,
  //       course: row?.course?._id || row?.course,
  //       is_locked: value,
  //     },
  //     ContentId: row?._id,
  //     dispatch,
  //   };
  //   dispatch(updateContentDetails(UpdateCredentials));
  // };

  return (
    <>
      {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : (
        <TableRow hover selected={selected}>
          {/* <TableCell padding="checkbox">
            <Checkbox checked={selected} onClick={onSelectRow} />
          </TableCell> */}
          <TableCell>
            <Typography sx={{ textTransform: 'capitalize', marginLeft: '5px' }} variant="caption">
              {/* {index + 1}    */}
              {(page - 1) * rowsPerPage + index + 1}
            </Typography>
          </TableCell>
          {/* <TableCell>
            <ListItemText
              primary={fDate(createdAt)}
              secondary={fTime(createdAt)}
              primaryTypographyProps={{ typography: 'body2', noWrap: true }}
              secondaryTypographyProps={{
                mt: 0.5,
                component: 'span',
                typography: 'caption',
              }}
            />
          </TableCell> */}

          <TableCell>{title}</TableCell>

          <TableCell width="50%">
            <TextMaxLine variant="caption" line={3}>
              {/* {description} */}
              {parse(description)}
            </TextMaxLine>
          </TableCell>

          <TableCell>
            <Label color={is_free ? 'success' : 'error'}>{is_free ? 'Free' : 'Paid'}</Label>
          </TableCell>

          {/* <TableCell>
            <Switch checked={is_locked} onChange={handleToggle} />
          </TableCell> */}

          <TableCell>
            <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
              <Box>
                {pdf_url?.length > 0 && (
                  <Tooltip title="PDF available, view pdf">
                    <a
                      href={pdf_url?.[0]?.url}
                      target="_blank"
                      rel="noreferrer"
                      download={pdf_url?.[0]?.url}
                    >
                      <PictureAsPdfIcon
                        sx={{ mr: 1.5, cursor: 'pointer' }}
                        fontSize="medium"
                        color="action"
                      />
                    </a>
                  </Tooltip>
                )}
              </Box>
              <Box>
                {training_pdf_url?.length > 0 && (
                  <Tooltip title="Training material available, view pdf">
                    <a
                      href={training_pdf_url?.[0]?.url}
                      target="_blank"
                      rel="noreferrer"
                      download={training_pdf_url?.[0]?.url}
                    >
                      <TextSnippetRoundedIcon
                        sx={{ mr: 1.5, cursor: 'pointer' }}
                        fontSize="medium"
                        color="warning"
                      />
                    </a>
                  </Tooltip>
                )}
              </Box>
              <Box>
                {video_url && (
                  <Tooltip title="Video available">
                    <a
                      href={`https://www.youtube.com/watch?v=${video_url}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <PlayCircleRoundedIcon
                        sx={{ cursor: 'pointer' }}
                        fontSize="medium"
                        color="error"
                      />
                    </a>
                  </Tooltip>
                )}
              </Box>
            </Stack>
          </TableCell>

          <TableCell align="right" sx={{ px: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        </TableRow>
      )}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        {/* <MenuItem onClick={() => handleViewClick(_id)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem> */}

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
            confirm.onTrue();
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
        content={`Are you sure want to delete '${title}' ?`}
        action={
          <Button variant="contained" color="error" onClick={() => handleDeleteConfirmClick(_id)}>
            Delete
          </Button>
        }
      />
    </>
  );
}

ContentTableRow.propTypes = {
  onDeleteRow: PropTypes.func,
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  onViewRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  loading: PropTypes.bool,
  colSpan: PropTypes.number,
  handleEditClick: PropTypes.any,
  index: PropTypes.any,
  rowsPerPage: PropTypes.any,
  page: PropTypes.any,
};
