import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableRow from '@mui/material/TableRow';
import Collapse from '@mui/material/Collapse';
import AddIcon from '@mui/icons-material/Add';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Stack, Button, CircularProgress, Box, Switch } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { getAllBulkContents } from 'src/server/api/content';

import Iconify from 'src/components/iconify';
import { useTable } from 'src/components/table';
import Scrollbar from 'src/components/scrollbar';

// ----------------------------------------------------------------------

// const TABLE_DATA = [
//   createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 3.99),
//   createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 4.99),
//   createData('Eclair', 262, 16.0, 24, 6.0, 3.79),
//   createData('Cupcake', 305, 3.7, 67, 4.3, 2.5),
//   createData('Gingerbread', 356, 16.0, 49, 3.9, 1.5),
// ];

// const tableData = [
//   {
//     name: 'Frozen yoghurt',
//     calories: 159,
//     fat: 6.0,
//     carbs: 24,
//     protein: 4.0,
//     price: 3.99,
//     history: [
//       { date: '2024-02-01', customerId: 'John Doe', amount: 3 },
//       { date: '2024-02-10', customerId: 'Jane Smith', amount: 1 },
//     ],
//   },
//   {
//     name: 'Ice cream sandwich',
//     calories: 237,
//     fat: 9.0,
//     carbs: 37,
//     protein: 4.3,
//     price: 4.99,
//     history: [
//       { date: '2024-02-05', customerId: 'Alice Johnson', amount: 2 },
//       { date: '2024-02-15', customerId: 'Bob Brown', amount: 5 },
//     ],
//   },
//   {
//     name: 'Eclair',
//     calories: 262,
//     fat: 16.0,
//     carbs: 24,
//     protein: 6.0,
//     price: 3.79,
//     history: [
//       { date: '2024-02-08', customerId: 'Charlie Green', amount: 4 },
//       { date: '2024-02-20', customerId: 'David White', amount: 2 },
//     ],
//   },
//   {
//     name: 'Cupcake',
//     calories: 305,
//     fat: 3.7,
//     carbs: 67,
//     protein: 4.3,
//     price: 2.5,
//     history: [
//       { date: '2024-02-12', customerId: 'Emma Black', amount: 3 },
//       { date: '2024-02-25', customerId: 'Frank Miller', amount: 2 },
//     ],
//   },
//   {
//     name: 'Gingerbread',
//     calories: 356,
//     fat: 16.0,
//     carbs: 49,
//     protein: 3.9,
//     price: 1.5,
//     history: [
//       { date: '2024-02-18', customerId: 'Grace Lee', amount: 1 },
//       { date: '2024-02-28', customerId: 'Hank Wilson', amount: 6 },
//     ],
//   },
// ];

const TABLE_HEAD = [
  { id: '', label: 'No.' },
  // { id: 'createDate', label: 'Created at' },
  { id: 'title', label: 'Title' },

  { id: 'description', label: 'Description' },
  { id: 'is_free', label: 'Status' },
  { id: 'subcontent', label: 'Sub-Content' },
  // { id: 'material', label: 'Material' },
  { id: '', label: '' },
];

// ----------------------------------------------------------------------

export function CollapsibleTable() {
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const dispatch = useDispatch();
  const params = useParams();
  const [tableData, setTableData] = useState([]);

  const { loading, contents } = useSelector((state) => ({
    loading: state.content.loading,
    contents: state.content.contents,
  }));

  useEffect(() => {
    setTableData(contents?.contents);
  }, [contents]);
  console.log(tableData);

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      // search: searchText || '',
      limit: table.rowsPerPage,

      courseId: params.id,
      // school: selectedSchool?.value,
      // course: selectedCourse?.value,
      dispatch,
    };
    dispatch(getAllBulkContents(credentials));
  }, [dispatch, table.page, table.rowsPerPage, params.id]);
  return (
    <Scrollbar>
      <Table sx={{ minWidth: 800 }}>
        <TableHead>
          <TableRow>
            {TABLE_HEAD.map((i, index) => (
              <TableCell key={index}>{i?.label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        {loading ? (
          <TableRow>
            <TableCell align="center" colSpan={12} sx={{ py: 3 }}>
              <Paper
                sx={{
                  textAlign: 'center',
                }}
              >
                <CircularProgress color="warning" />
              </Paper>
            </TableCell>
          </TableRow>
        ) : null}
        <TableBody>
          {tableData?.map((row, index) => (
            <CollapsibleTableRow
              key={index}
              row={row?.mainContent}
              subContents={row?.subContents}
            />
          ))}
        </TableBody>
      </Table>
    </Scrollbar>
  );
}

function CollapsibleTableRow({ key, row, subContents }) {
  const collapsible = useBoolean();
  console.log(key);

  const handleToggleActive = (e, value) => {
    // console.log('value=>', e.target.checked);
    // const UpdateCredentials = {
    //   // state: {
    //   //   is_active: e.target.checked,
    //   // },
    //   gradeId: _id,
    //   dispatch,
    // };
    // dispatch(updateCourseGradeStatus(UpdateCredentials));
  };

  return (
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell component="th" scope="row">
          {key + 1}
        </TableCell>
        <TableCell align="left">{row.title}</TableCell>
        <TableCell align="left">{parse(row.description)}</TableCell>
        <TableCell align="right">
          <Box display="flex" flexDirection="column" alignItems="start">
            <Switch checked={row?.is_active} onChange={(e) => handleToggleActive(e)} />
            <Typography variant="caption">{row?.is_active ? 'Published' : 'Draft'}</Typography>
          </Box>
        </TableCell>{' '}
        {/* <TableCell align="right">{row.protein}</TableCell> */}
        <TableCell>
          <IconButton
            size="small"
            color={collapsible.value ? 'inherit' : 'default'}
            onClick={collapsible.onToggle}
          >
            <Iconify
              icon={collapsible.value ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
            />
          </IconButton>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell sx={{ py: 0 }} colSpan={6}>
          <Collapse in={collapsible.value} timeout="auto" unmountOnExit>
            <Paper
              variant="outlined"
              sx={{
                py: 2,
                mb: 2,
                borderRadius: 1.5,
                ...(collapsible.value && { boxShadow: (theme) => theme.customShadows.z20 }),
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" px={2}>
                <Typography variant="h6" component="div" sx={{ p: 2 }}>
                  Sub Contents ({subContents?.length})
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                  {' '}
                  New
                </Button>
              </Stack>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    {TABLE_HEAD?.map((i, k) => (
                      <TableCell key={k}>{i?.label}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {subContents?.map((historyRow, k) => (
                    <TableRow key={historyRow.date}>
                      <TableCell component="th" scope="row">
                        {k + 1}
                      </TableCell>
                      <TableCell align="right">{historyRow.title}</TableCell>
                      <TableCell align="right">{historyRow.description}</TableCell>
                      <TableCell align="left">
                        <Box
                          display="flex"
                          flexDirection="column"
                          alignItems="center"
                          justifyContent="start"
                        >
                          <Switch
                            checked={historyRow?.is_active}
                            onChange={(e) => handleToggleActive(e)}
                          />
                          <Typography variant="caption">
                            {historyRow?.is_active ? 'Published' : 'Draft'}
                          </Typography>
                        </Box>
                      </TableCell>{' '}
                      {/* <TableCell>
                        <IconButton
                          size="small"
                          color={collapsible.value ? 'inherit' : 'default'}
                          onClick={collapsible.onToggle}
                        >
                          <Iconify
                            icon={
                              collapsible.value
                                ? 'eva:arrow-ios-upward-fill'
                                : 'eva:arrow-ios-downward-fill'
                            }
                          />
                        </IconButton>
                      </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}
CollapsibleTableRow.propTypes = {
  row: PropTypes.any,
  key: PropTypes.func,
  subContents: PropTypes.any,
};
