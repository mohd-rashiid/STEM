
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import {
  Card,
  Stack,
  Button,
  // Divider,
  Tooltip,
  // MenuItem,
  TextField,
  TableContainer,
  InputAdornment,
  CircularProgress,
} from '@mui/material';

import {
  getAllBulkContents,
} from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import CreateContentDialog from 'src/sections/content/contentCreate';

import CollapsibleTableRow from './collabsable-Table-Row'
// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: '', label: 'No.' },
  // { id: 'createDate', label: 'Created at' },
  { id: 'title', label: 'Title' },
  { id: 'subcontent', label: 'Sub-Content' },
  // { id: 'subcription', label: 'Subscription' },
  { id: 'materials', label: 'Materials' },
  { id: 'is_free', label: 'Status' },
  { id: 'action', label: 'Action' },

  // { id: 'material', label: 'Material' },
  { id: '', label: '' },
];

// ----------------------------------------------------------------------

export function CollapsibleTable() {
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const dispatch = useDispatch();
  const params = useParams();
  const [tableData, setTableData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openCreateContentDialog, setOpenCreateContentDialog] = useState(false);
  const [openContentId, setOpenContentId] = useState({});

  const { loading, contents, createdContent } = useSelector((state) => ({
    loading: state.content.loading,
    contents: state.content.contents,
    createdContent: state.content.createdContent,
  }));

  const totalPage = contents?.total;
  const identifier = 'admin-contents';

  useEffect(() => {
    setTableData(contents?.contents);
  }, [contents]);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      limit: table.rowsPerPage,
      courseId: params.id,
      search: searchQuery,
      dispatch,
    };
    dispatch(getAllBulkContents(credentials));
  }, [dispatch, table.page, table.rowsPerPage, params.id, searchQuery, openCreateContentDialog]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value); // Update state
  };

  return (
    <Card sx={{ p: 3 }}>
      {/* Header Section */}
      {openCreateContentDialog && (
        <CreateContentDialog
          isUpdate={openContentId}
          setOpenContentId={setOpenContentId}
          setOpen={setOpenCreateContentDialog}
          open={openCreateContentDialog}
        />
      )}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">Contents ({tableData?.length || 0})</Typography>
        <Button
          variant="contained"
          color="inherit"
          sx={{ width: '181px', height: '36px' }}
          onClick={() => setOpenCreateContentDialog(true)}
          startIcon={<Iconify icon="eva:plus-fill" />}
        >
          New Content
        </Button>
      </Stack>
      {/* Search Bar */}
      <TextField
        fullWidth
        onChange={handleSearch}
        placeholder="Search a Content"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ maxWidth: 250, height: 40, mb: 2 }}
      />
      {/* Table Container */}
      <Card sx={{ border: '1px solid #DDE0E3' }}>
        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
          <TableSelectedAction
            dense={table.dense}
            numSelected={table.selected?.length}
            rowCount={tableData?.length}
            onSelectAllRows={(checked) => {
              table.onSelectAllRows(
                checked,
                tableData.map((row) => row.id)
              );
            }}
            action={
              <Stack direction="row">
                <Tooltip title="Sent">
                  <IconButton color="primary">
                    <Iconify icon="iconamoon:send-fill" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download">
                  <IconButton color="primary">
                    <Iconify icon="eva:download-outline" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Print">
                  <IconButton color="primary">
                    <Iconify icon="solar:printer-minimalistic-bold" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton color="primary">
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Tooltip>
              </Stack>
            }
          />

          <Scrollbar>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                rowCount={tableData?.length}
                numSelected={table.selected?.length}
                onSort={table.onSort}
              />

              {loading && (
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
                      <Paper sx={{ textAlign: 'center' }}>
                        <CircularProgress color="warning" />
                      </Paper>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}

              <TableBody>
                {(tableData || []).map((row, index) => (
                  <CollapsibleTableRow
                    createdContent={createdContent}
                    key={index}
                    row={row?.mainContent}
                    index={index}
                    page={table.page + 1}
                    rowsPerPage={table.rowsPerPage || 5}
                    subContents={row?.subContents}
                    setTableData={setTableData}
                    setOpenCreateContentDialog={setOpenCreateContentDialog}
                    setOpenContentId={setOpenContentId}
                  />
                ))}
              </TableBody>

              <TableNoData title="Contents" notFound={!tableData?.length} />
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>{' '}
      <TablePaginationCustom
        count={totalPage || 0}
        page={table.page}
        rowsPerPage={table.rowsPerPage}
        onPageChange={table.onChangePage}
        onRowsPerPageChange={table.onChangeRowsPerPage}
        dense={table.dense}
        onChangeDense={table.onChangeDense}
        identifier={identifier}
      />
    </Card>
  );
}

// function CollapsibleTableRow({
//   row,
//   subContents,
//   setTableData,
//   setOpenCreateContentDialog,
//   setOpenContentId,
//   createdContent,
//   index,
//   page,
//   rowsPerPage,
// }) {
//   const collapsible = useBoolean();
//   const [openCreateSubContentDialog, setOpenCreateSubContentDialog] = useState(false);
//   const [openSubContentId, setOpenSubContentId] = useState(null);
//   const [selectedRow, setSelectedRow] = useState(null);
//   const dispatch = useDispatch();
//   const confirm = useBoolean();
//   const params = useParams();
//   const handleEditClick = (item) => {
//     setOpenCreateContentDialog(true);
//     setOpenContentId(item);
//   };
//   const handleEditSubcontentClick = (item) => {
//     setOpenCreateSubContentDialog(true);
//     setOpenSubContentId(item);
//   };

//   const handleToggle = (e, value) => {
//     const updatedRow = { ...row, is_active: value };
//     const updateCredentials = {
//       state: { ...updatedRow, course: row?.course?._id }, // Fixed line
//       ContentId: row?._id,
//       dispatch,
//     };
//     dispatch(updateContentDetails(updateCredentials));
//     setTableData((prevData) =>
//       prevData.map((item) =>
//         item.mainContent._id === row._id ? { ...item, mainContent: updatedRow } : item
//       )
//     );
//   };

//   const handleDelete = (item) => {
//     if (item?._id) {
//       dispatch(softDeleteContent({ ContentId: item?._id, dispatch, courseId: params?.id }));
//     }
//     confirm.onFalse();
//   };

//   const handleDeleteContetent = () => {
//     handleDelete(row);
//   };

//   // const handleDeleteSubcontent = (item) => {
//   //   console.log('delete item', item);

//   //   dispatch(deleteContent({ ContentId: item?._id, dispatch }));
//   //   // confirm.onFalse();
//   // };

//   const [isExpanded, setIsExpanded] = useState(false);

//   const handleToggleCollabse = () => {
//     setIsExpanded((prev) => !prev);
//     collapsible.onToggle();
//   };
//   useEffect(() => {
//     if (subContents?.some((content) => content._id === createdContent?._id)) {
//       setIsExpanded(true);
//     }
//   }, [createdContent, subContents]);

//   return (
//     <>
//       {openCreateSubContentDialog && (
//         <CreateSubContentDialog
//           isUpdate={openSubContentId}
//           setOpenContentId={setOpenSubContentId}
//           setOpen={setOpenCreateSubContentDialog}
//           open={openCreateSubContentDialog}
//           contentId={row}
//           handleToggleCollabse={handleToggleCollabse}
//         />
//       )}

//       <TableRow>
//         <TableCell> {(page - 1) * rowsPerPage + index + 1}</TableCell>
//         <TableCell align="left">{row?.title}</TableCell>
//         <TableCell align="left">
//           {subContents?.length > 0 ? (
//             <Stack direction="row" alignItems="center" spacing={1}>
//               <Label>Sub-Contents ({subContents?.length})</Label>
//               <IconButton onClick={handleToggleCollabse} sx={{ padding: 0 }}>
//                 {isExpanded ? (
//                   <ExpandLessIcon fontSize="small" />
//                 ) : (
//                   <ExpandMoreIcon fontSize="small" />
//                 )}
//               </IconButton>
//             </Stack>
//           ) : (
//             <Button
//               variant="outlined"
//               startIcon={<AddIcon />}
//               onClick={() => setOpenCreateSubContentDialog(true)}
//               sx={{
//                 width: '132px',
//                 height: '24px',
//                 fontSize: '12px',
//                 borderRadius: '6px',
//                 color: '#6b7280',
//                 borderColor: '#ccc',
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 textTransform: 'none',
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               New Sub-Content
//             </Button>
//           )}
//         </TableCell>
//         {/* <TableCell align="center">Demo</TableCell> */}
//         <TableCell align="center">
//           <Stack direction="row" alignItems="center" spacing={1}>
//             {row?.is_youtube && <PlayCircleIcon sx={{ color: 'red' }} />}

//             {row?.is_pdf && (
//               <Box
//                 component="img"
//                 src="/assets/icons/files/ic_pdf.svg"
//                 sx={{ width: 22, height: 22 }}
//               />
//             )}

//             {row?.training_pdf_url?.length > 0 && (
//               <Box component="img" src={trainingPdfimage} sx={{ width: 22, height: 22 }} />
//             )}
//           </Stack>
//         </TableCell>

//         <TableCell align="left">
//           <Switch checked={row?.is_active} onChange={(e) => handleToggle(e, e.target.checked)} />
//           <Typography variant="caption">{row?.is_active ? 'Published' : 'Draft'}</Typography>
//         </TableCell>
//         <TableCell
//           align="left"
//           sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
//         >
//           <IconButton onClick={() => handleEditClick(row)}>
//             <Iconify icon="solar:pen-bold" />
//           </IconButton>
//           <IconButton
//             onClick={() => {
//               setSelectedRow(row);
//               confirm.onTrue();
//             }}
//           >
//             <Iconify icon="mdi:delete" color="gray" fontSize={20} />
//           </IconButton>
//         </TableCell>
//       </TableRow>

//       <TableRow>
//         <TableCell colSpan={6} sx={{ py: 0 }}>
//           <Collapse in={isExpanded} timeout="auto" unmountOnExit>
//             <Paper variant="outlined" sx={{ borderRadius: 1.5 }}>
//               <Stack
//                 direction="row"
//                 alignItems="center"
//                 justifyContent="space-between"
//                 mb={2}
//                 p={2}
//               >
//                 <Typography variant="h6">Sub Contents ({subContents?.length})</Typography>
//                 <Button variant="contained" onClick={() => setOpenCreateSubContentDialog(true)}>
//                   New
//                 </Button>
//               </Stack>
//               {subContents?.length > 0 && (
//                 <Table size="small">
//                   <TableHead>
//                     <TableRow>
//                       <TableCell>#</TableCell>
//                       <TableCell>Title</TableCell>
//                       <TableCell>Description</TableCell>
//                       <TableCell>Materials</TableCell>
//                       <TableCell>Status</TableCell>
//                       <TableCell>Actions</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {subContents.map((subItem, k) => (
//                       <TableRow key={k}>
//                         <TableCell>{k + 1}</TableCell>
//                         <TableCell align="left">{subItem.title}</TableCell>
//                         <TableCell align="left">{parse(subItem.description)}</TableCell>
//                         <TableCell align="center">
//                           <Stack direction="row" alignItems="center" spacing={1}>
//                             {subItem?.is_youtube && <PlayCircleIcon sx={{ color: 'red' }} />}

//                             {subItem?.is_pdf && (
//                               <Box
//                                 component="img"
//                                 src="/assets/icons/files/ic_pdf.svg"
//                                 sx={{ width: 22, height: 22 }}
//                               />
//                             )}

//                             {subItem?.training_pdf_url?.length > 0 && (
//                               <Box
//                                 component="img"
//                                 src={trainingPdfimage}
//                                 sx={{ width: 22, height: 22 }}
//                               />
//                             )}
//                           </Stack>
//                         </TableCell>
//                         <TableCell align="left">
//                           <Switch
//                             checked={subItem?.is_active}
//                             onChange={(e) => handleToggle(e, !subItem?.is_active)}
//                           />
//                           <Typography variant="caption">
//                             {subItem?.is_active ? 'Published' : 'Draft'}
//                           </Typography>
//                         </TableCell>
//                         <TableCell
//                           align="left"
//                           sx={{
//                             display: 'flex',
//                             justifyContent: 'space-between',
//                             alignItems: 'center',
//                           }}
//                         >
//                           <IconButton onClick={() => handleEditSubcontentClick(subItem)}>
//                             <Iconify icon="solar:pen-bold" />
//                           </IconButton>
//                           <IconButton onClick={() => handleDelete(subItem)}>
//                             <Iconify icon="mdi:delete" color="gray" fontSize={20} />
//                           </IconButton>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               )}
//             </Paper>
//           </Collapse>
//         </TableCell>
//       </TableRow>

//       <ConfirmDialog
//         open={confirm.value}
//         onClose={confirm.onFalse}
//         title="Delete"
//         onConfirmClick={handleDeleteContetent}
//         content={`Are you sure you want to delete ${selectedRow?.title}?`}
//         // action={
//         //   <Button variant="contained" color="error" onClick={handleDelete}>
//         //     Delete
//         //   </Button>
//         // }
//       />
//     </>
//   );
// }

// CollapsibleTableRow.propTypes = {
//   row: PropTypes.any,
//   subContents: PropTypes.any,
//   setTableData: PropTypes.func.isRequired,
//   setOpenCreateContentDialog: PropTypes.any,
//   setOpenContentId: PropTypes.any,
//   index: PropTypes.any,
//   page: PropTypes.any,
//   rowsPerPage: PropTypes.any,
//   createdContent: PropTypes.any,
// };
