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
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import {
  Card,
  Stack,
  Table,
  Switch,
  Container,
  TableBody,
  Typography,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetRoles } from 'src/hooks/useHandleSessions';
// import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

// import { useNavigate } from 'react-router';

// import { paths } from 'src/routes/routes/paths';

// import { fDate, fTime } from 'src/utils/format-time';

import { useState } from 'react';

import { deleteContent, updateContentDetails } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import Label from 'src/components/label/label';
import Scrollbar from 'src/components/scrollbar';
import TextMaxLine from 'src/components/text-max-line';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import { useTable, TableHeadCustom } from 'src/components/table';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import CreateSubContentDialog from './sub-contentCreate';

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
  const { mainContent, title, is_free, subcontent, _id } = row;

  const dispatch = useDispatch();
  const confirm = useBoolean();
  const popover = usePopover();
  const { role } = useGetRoles();
  const [isShowSub, setIsShowSub] = useState(false);
  // const navigate = useNavigate();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const [openCreateContentDialog, setOpenCreateContentDialog] = useState(false);
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_sub-content`);
  const [openContentId, setOpenContentId] = useState({});

  const handleShow = () => {
    setIsShowSub(!isShowSub);
  };

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    // { id: 'createDate', label: 'Created at' },
    { id: 'title', label: 'Title' },

    { id: 'description', label: 'Description' },
    { id: 'is_free', label: 'Status' },
    // { id: 'material', label: 'Material' },
    { id: '', label: '' },
  ];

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

  const handleToggle = (e, value) => {
    const UpdateCredentials = {
      state: {
        ...row,
        course: row?.course?._id || row?.course,
        is_free: value,
      },
      ContentId: row?._id,
      dispatch,
    };
    dispatch(updateContentDetails(UpdateCredentials));
  };

  const handleEditClickSubContent = (item) => {
    setOpenCreateContentDialog(true);
    setOpenContentId(item);
  };

  return (
    <>
      {openCreateContentDialog && (
        <CreateSubContentDialog
          isUpdate={openContentId}
          setOpenContentId={setOpenContentId}
          setOpen={setOpenCreateContentDialog}
          open={openCreateContentDialog}
          contentId={_id}
        />
      )}
      {loading ? (
        <TableRow>
          <TableCell colSpan={colSpan + 1} align="center">
            <CircularProgress size="16px" />
          </TableCell>
        </TableRow>
      ) : (
        <>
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

            <TableCell>{mainContent?.title}</TableCell>

            <TableCell width="50%">
              <TextMaxLine variant="caption" line={3}>
                {/* {description} */}
                {parse(mainContent.description)}
              </TextMaxLine>
            </TableCell>

            {/* <TableCell>
            <Label color={is_free ? 'success' : 'error'}>{is_free ? 'Free' : 'Paid'}</Label>
          </TableCell> */}

            <TableCell>
              <Stack direction="row" alignItems="center">
                <Switch checked={is_free} onChange={handleToggle} />
                <Typography>{is_free === true ? 'Free' : 'Paid'}</Typography>
              </Stack>
            </TableCell>
            <TableCell>
              <Stack direction="row" alignItems="center" onClick={handleShow}>
                <Label sx={{ backgroundColor: '#FFF8EE', px: 2, color: '#212B36' }}>
                  Sub-Content ({row?.subContents?.length || 0}){' '}
                  {isShowSub ? (
                    <ExpandLessIcon fontSize="small" />
                  ) : (
                    <ExpandMoreIcon fontSize="small" />
                  )}
                </Label>
              </Stack>
            </TableCell>

            {/* <TableCell>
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
          </TableCell> */}

            <TableCell align="right" sx={{ px: 1 }}>
              <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
                <Iconify icon="eva:more-vertical-fill" />
              </IconButton>
            </TableCell>
          </TableRow>
          <TableRow>
            {isShowSub && (
              <Container maxWidth={settings.themeStretch ? false : 'xl'} style={{ padding: '0px' }}>
                <Card>
                  {/* <Tabs
            value={sort}
            onChange={(e, newValue) => setSort(newValue)}
            sx={{
              px: 2.5,
              boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            }}
          >
            {TABS?.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={tab.label}
                iconPosition="end"
                icon={<Label color={tab.color}>{tab.count}</Label>}
              />
            ))}
          </Tabs> */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ margin: '1rem' }}
                  >
                    <Typography fontSize="20px" fontWeight={500} color="#212B36">
                      Contents (2)
                    </Typography>
                    <Button
                      sx={{ width: '200px' }}
                      onClick={() => setOpenCreateContentDialog(true)}
                      variant="contained"
                      startIcon={<Iconify icon="mingcute:add-line" />}
                    >
                      New Sub-Content
                    </Button>
                  </Stack>

                  <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
                    <Scrollbar>
                      <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
                        <TableHeadCustom
                          order={table.order}
                          orderBy={table.orderBy}
                          headLabel={TABLE_HEAD}
                          rowCount={subcontent?.length}
                          numSelected={table.selected?.length}
                          onSort={table.onSort}
                          // onSelectAllRows={(checked) =>
                          //   table.onSelectAllRows(
                          //     checked,
                          //     tableData.map((row) => row.id)
                          //   )
                          // }
                        />

                        <TableBody>
                          {(subcontent || []).map((i, key) => (
                            <ContentTableRow
                              // setOpenCreateContentDialog={setOpenCreateContentDialog}
                              // setOpenContentId={setOpenContentId}
                              index={key}
                              page={table.page + 1}
                              rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                              // handleEditClick={handleEditClick}
                              key={row.id}
                              row={i}
                              selected={table?.selected?.includes(row.id)}
                              onSelectRow={() => table.onSelectRow(row.id)}
                              // onViewRow={() => handleViewRow(row.id)}
                              onEditRow={() => handleEditClickSubContent(i)}
                              // onDeleteRow={() => handleDeleteRow(row.id)}
                              loading={loading}
                              colSpan={TABLE_HEAD?.length}
                            />
                          ))}
                        </TableBody>
                        {/* <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
                />  */}

                        {/* <TableNoData notFound={notFound} /> */}
                      </Table>
                    </Scrollbar>
                  </TableContainer>

                  {/* <TablePaginationCustom
                  count={totalPage || 0}
                  page={table.page}
                  rowsPerPage={table.rowsPerPage}
                  onPageChange={table.onChangePage}
                  onRowsPerPageChange={table.onChangeRowsPerPage}
                  dense={table.dense}
                  onChangeDense={table.onChangeDense}
                  identifier={identifier}
                /> */}
                </Card>
              </Container>
            )}
          </TableRow>
        </>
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
