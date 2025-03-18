// // import { useTheme } from '@emotion/react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useState, useEffect, useCallback } from 'react';

// import Card from '@mui/material/Card';
// import Table from '@mui/material/Table';
// import Stack from '@mui/material/Stack';
// import Button from '@mui/material/Button';
// import Tooltip from '@mui/material/Tooltip';
// import TableBody from '@mui/material/TableBody';
// import IconButton from '@mui/material/IconButton';
// import TableContainer from '@mui/material/TableContainer';
// import {
//   Tab,
//   Tabs,
//   Paper,
//   alpha,
//   TableRow,
//   useTheme,
//   TableCell,
//   TextField,
//   InputAdornment,
//   CircularProgress,
// } from '@mui/material';

// import { useRouter } from 'src/routes/hooks';
// import { paths } from 'src/routes/routes/paths';

// import { useBoolean } from 'src/hooks/use-boolean';

// import { getAllCourseCategoryList } from 'src/server/api/courses';

// import Label from 'src/components/label';
// import Iconify from 'src/components/iconify';
// import Scrollbar from 'src/components/scrollbar';
// import { useSnackbar } from 'src/components/snackbar';
// import { ConfirmDialog } from 'src/components/custom-dialog';
// import { LoadingScreen } from 'src/components/loading-screen';
// import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
// import {
//   useTable,
//   // emptyRows,
//   TableNoData,
//   // TableEmptyRows,
//   TableHeadCustom,
//   TableSelectedAction,
//   TablePaginationCustom,
// } from 'src/components/table';

// import CreateCourseCategoryDialog from 'src/sections/course/Category/courseCategoryCreate';
// import CourseCategoryTableRow from 'src/sections/course/Category/course-category-table-row';

// // ----------------------------------------------------------------------

// // ----------------------------------------------------------------------

// export default function CourseCategoryList() {
//   const { enqueueSnackbar } = useSnackbar();
//   const dispatch = useDispatch();
//   const theme = useTheme();
//   const router = useRouter();
//   const table = useTable({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 });
//   const confirm = useBoolean();

//   // const { role } = useGetRoles();
//   const { loading, courseCategoryList, statusLoading, courseCategoryCount } = useSelector(
//     (state) => ({
//       loading: state.Course.courseCategoryLoading,
//       statusLoading: state.Course.categoryStatusLoading,
//       courseCategoryList: state.Course.courseCategory,
//       courseCategoryCount: state.Course.courseCategory?.count,
//       ExcelData: state.excel.ExcelData,
//     })
//   );
//   const [tab, setTab] = useState('all');

//   const identifier = 'admin-course';
//   const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
//   // const [saleStatus, setSaleStatus] = useState('');
//   // const [selectedServices, setSelectedServices] = useState([]);

//   // console.log(saleStatus);
//   // const handleServiceChange = (selected) => {
//   //   setSelectedServices(selected);
//   // };

//   // Pass the selected values to the SecondModel as a prop
//   // const propsForSecondModel = {
//   //   saleStatus,
//   //   selectedServices,
//   // };
//   const [openCreateSchoolDialog, setOpenCreateSchoolDialog] = useState(false);
//   const [openSchoolId, setOpenSchoolId] = useState({});
//   const [searchText, setSearchText] = useState();

//   const [tableData, setTableData] = useState([]);
//   const totalPage = courseCategoryList?.total;

//   const TABLE_HEAD = [
//     { id: '', label: 'No.' },
//     // { id: 'createDate', label: 'Created at' },
//     { id: 'title', label: 'Title' },
//     // { id: 'description', label: 'Description' },
//     // { id: 'priority', label: 'Priority' },
//     { id: 'active', label: 'Active' },
//     { id: '', label: '' },
//   ];
//   const TABS = [
//     {
//       label: 'All',
//       value: 'all',
//       count: courseCategoryCount?.allCount,
//       color: 'success',
//     },
//     {
//       label: 'Published',
//       value: 'active',
//       color: 'warning',
//       count: courseCategoryCount?.activeCount,
//     },
//     {
//       label: 'Draft',
//       value: 'inActive',
//       color: 'error',
//       count: courseCategoryCount?.inActiveCount,
//     },
//   ];

//   useEffect(() => {
//     const credentials = {
//       page: table.page + 1,
//       search: searchText || '',
//       limit: storedRowsPerPage||table.rowsPerPage,
//       tab,
//       dispatch,
//     };
//     dispatch(getAllCourseCategoryList(credentials));
//   }, [dispatch, searchText, storedRowsPerPage, tab, table.page, table.rowsPerPage]);

//   useEffect(() => {
//     setTableData(courseCategoryList?.courseCategories);
//   }, [courseCategoryList]);

//   const dataInPage = [];

//   const canReset = false;

//   const notFound = (!tableData?.length && canReset) || !tableData?.length;

//   const handleDeleteRow = useCallback(
//     (id) => {
//       const deleteRow = tableData?.filter((row) => row.id !== id);
//       enqueueSnackbar('Delete success!');
//       setTableData(deleteRow);
//       table.onUpdatePageDeleteRow(dataInPage?.length);
//     },
//     [dataInPage?.length, enqueueSnackbar, table, tableData]
//   );

//   const handleDeleteRows = () => {};

//   const handleEditRow = useCallback(
//     (id) => {
//       router.push(paths.dashboard.invoice.edit(id));
//     },
//     [router]
//   );

//   const handleViewRow = useCallback(
//     (id) => {
//       router.push(paths.dashboard.invoice.details(id));
//     },
//     [router]
//   );
//   const handleEditClick = (row) => {
//     if (row) {
//       setOpenSchoolId(row);
//     }
//     setOpenCreateSchoolDialog(true);
//   };

//   // const setPage = () => {
//   //   table.setPage(0);
//   // };
//   const handleSearchCourseCategory = (e) => {
//     setSearchText(e.target.value);
//   };

//   return (
//     <>
//       {openCreateSchoolDialog && (
//         <CreateCourseCategoryDialog
//           isUpdate={openSchoolId}
//           setOpenSchoolId={setOpenSchoolId}
//           setOpen={setOpenCreateSchoolDialog}
//           open={openCreateSchoolDialog}
//         />
//       )}
//       <CustomBreadcrumbs
//         heading="Course Categories"
//         links={[
//           {
//             name: 'Dashboard',
//             href: paths.dashboard.root,
//           },
//           {
//             name: 'Course',
//             href: paths.dashboard.course,
//           },
//           {
//             name: 'Category',
//           },
//         ]}
//         action={
//           <Button
//             onClick={() => setOpenCreateSchoolDialog(true)}
//             variant="contained"
//             startIcon={<Iconify icon="mingcute:add-line" />}
//           >
//             New Category
//           </Button>
//         }
//         sx={{
//           pb: 2,
//           width: '50%',
//         }}
//       />

//       <Card sx={{ p: 2, width: '50%' }}>
//         <Tabs
//           value={tab}
//           onChange={(e, newValue) => setTab(newValue)}
//           sx={{
//             px: 2.5,
//             boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
//           }}
//         >
//           {TABS?.map((t) => (
//             <Tab
//               key={t.value}
//               value={t.value}
//               label={t.label}
//               iconPosition="end"
//               icon={
//                 <Label
//                   variant={((t.value === 'all' || t.value === tab) && 'filled') || 'soft'}
//                   color={t.color}
//                 >
//                   {t.count}
//                 </Label>
//               }
//             />
//           ))}
//         </Tabs>
//         <Stack
//           direction="row"
//           alignItems="center"
//           spacing={2}
//           flexGrow={1}
//           sx={{ width: '50%' }}
//           lg={3}
//           py={2}
//         >
//           <TextField
//             fullWidth
//             // value={filters.name}
//             className="small-select"
//             onChange={handleSearchCourseCategory}
//             placeholder="Search a Category"
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </Stack>

//         <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
//           <TableSelectedAction
//             dense={table.dense}
//             numSelected={table.selected?.length}
//             rowCount={tableData?.length}
//             onSelectAllRows={(checked) => {
//               table.onSelectAllRows(
//                 checked,
//                 tableData.map((row) => row.id)
//               );
//             }}
//             action={
//               <Stack direction="row">
//                 <Tooltip title="Sent">
//                   <IconButton color="primary">
//                     <Iconify icon="iconamoon:send-fill" />
//                   </IconButton>
//                 </Tooltip>

//                 <Tooltip title="Download">
//                   <IconButton color="primary">
//                     <Iconify icon="eva:download-outline" />
//                   </IconButton>
//                 </Tooltip>

//                 <Tooltip title="Print">
//                   <IconButton color="primary">
//                     <Iconify icon="solar:printer-minimalistic-bold" />
//                   </IconButton>
//                 </Tooltip>

//                 <Tooltip title="Delete">
//                   <IconButton color="primary" onClick={confirm.onTrue}>
//                     <Iconify icon="solar:trash-bin-trash-bold" />
//                   </IconButton>
//                 </Tooltip>
//               </Stack>
//             }
//           />

//           <Scrollbar>
//             {statusLoading && (
//               <Stack sx={{ mb: 2, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
//                 <LoadingScreen sx={{ width: '100%' }} minWidth="100%" />
//               </Stack>
//             )}
//             <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 500 }}>
//               <TableHeadCustom
//                 order={table.order}
//                 orderBy={table.orderBy}
//                 headLabel={TABLE_HEAD}
//                 rowCount={tableData?.length}
//                 numSelected={table.selected?.length}
//                 onSort={table.onSort}
//                 // onSelectAllRows={(checked) =>
//                 //   table.onSelectAllRows(
//                 //     checked,
//                 //     tableData.map((row) => row.id)
//                 //   )
//                 // }
//               />

//               {loading ? (
//                 <TableBody>
//                   <TableRow>
//                     <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
//                       <Paper
//                         sx={{
//                           textAlign: 'center',
//                         }}
//                       >
//                         <CircularProgress color="warning" />
//                       </Paper>
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               ) : (
//                 <TableBody>
//                   {(tableData || []).map((row, index) => (
//                     <CourseCategoryTableRow
//                       // setOpenCreateSchoolDialog={setOpenCreateSchoolDialog}
//                       // setOpenSchoolId={setOpenSchoolId}
//                       index={index}
//                       page={table.page + 1}
//                       rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
//                       handleEditClick={handleEditClick}
//                       key={row.id}
//                       row={row}
//                       selected={table?.selected?.includes(row.id)}
//                       onSelectRow={() => table.onSelectRow(row.id)}
//                       onViewRow={() => handleViewRow(row.id)}
//                       onEditRow={() => handleEditRow(row.id)}
//                       onDeleteRow={() => handleDeleteRow(row.id)}
//                       loading={loading}
//                       colSpan={TABLE_HEAD?.length}
//                     />
//                   ))}
//                 </TableBody>
//               )}

//               {/* <TableEmptyRows
//                   height={denseHeight}
//                   emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
//                 />  */}
//               {courseCategoryList?.total === 0 && <TableNoData notFound={notFound} />}
//             </Table>
//           </Scrollbar>
//         </TableContainer>

//         <TablePaginationCustom
//           count={totalPage || 0}
//           page={table.page}
//           rowsPerPage={table.rowsPerPage}
//           onPageChange={table.onChangePage}
//           onRowsPerPageChange={table.onChangeRowsPerPage}
//           dense={table.dense}
//           onChangeDense={table.onChangeDense}
//           identifier={identifier}
//         />
//       </Card>

//       <ConfirmDialog
//         open={confirm.value}
//         onClose={confirm.onFalse}
//         title="Delete"
//         content={
//           <>
//             Are you sure want to delete <strong> {table.selected.length} </strong> items?
//           </>
//         }
//         action={
//           <Button
//             variant="contained"
//             color="error"
//             onClick={() => {
//               handleDeleteRows();
//               confirm.onFalse();
//             }}
//           >
//             Delete
//           </Button>
//         }
//       />
//     </>
//   );
// }
