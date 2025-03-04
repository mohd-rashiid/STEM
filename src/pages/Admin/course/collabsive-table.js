import PropTypes from 'prop-types';

import Table from '@mui/material/Table';
import Paper from '@mui/material/Paper';
import TableRow from '@mui/material/TableRow';
import Collapse from '@mui/material/Collapse';
import { Stack, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TableHead from '@mui/material/TableHead';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

// ----------------------------------------------------------------------

// const TABLE_DATA = [
//   createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 3.99),
//   createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 4.99),
//   createData('Eclair', 262, 16.0, 24, 6.0, 3.79),
//   createData('Cupcake', 305, 3.7, 67, 4.3, 2.5),
//   createData('Gingerbread', 356, 16.0, 49, 3.9, 1.5),
// ];

const tableData = [
  {
    name: 'Frozen yoghurt',
    calories: 159,
    fat: 6.0,
    carbs: 24,
    protein: 4.0,
    price: 3.99,
    history: [
      { date: '2024-02-01', customerId: 'John Doe', amount: 3 },
      { date: '2024-02-10', customerId: 'Jane Smith', amount: 1 },
    ],
  },
  {
    name: 'Ice cream sandwich',
    calories: 237,
    fat: 9.0,
    carbs: 37,
    protein: 4.3,
    price: 4.99,
    history: [
      { date: '2024-02-05', customerId: 'Alice Johnson', amount: 2 },
      { date: '2024-02-15', customerId: 'Bob Brown', amount: 5 },
    ],
  },
  {
    name: 'Eclair',
    calories: 262,
    fat: 16.0,
    carbs: 24,
    protein: 6.0,
    price: 3.79,
    history: [
      { date: '2024-02-08', customerId: 'Charlie Green', amount: 4 },
      { date: '2024-02-20', customerId: 'David White', amount: 2 },
    ],
  },
  {
    name: 'Cupcake',
    calories: 305,
    fat: 3.7,
    carbs: 67,
    protein: 4.3,
    price: 2.5,
    history: [
      { date: '2024-02-12', customerId: 'Emma Black', amount: 3 },
      { date: '2024-02-25', customerId: 'Frank Miller', amount: 2 },
    ],
  },
  {
    name: 'Gingerbread',
    calories: 356,
    fat: 16.0,
    carbs: 49,
    protein: 3.9,
    price: 1.5,
    history: [
      { date: '2024-02-18', customerId: 'Grace Lee', amount: 1 },
      { date: '2024-02-28', customerId: 'Hank Wilson', amount: 6 },
    ],
  },
];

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

        <TableBody>
          {tableData.map((row) => (
            <CollapsibleTableRow key={row.name} row={row} />
          ))}
        </TableBody>
      </Table>
    </Scrollbar>
  );
}

function CollapsibleTableRow({ row }) {
  const collapsible = useBoolean();

  return (
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell component="th" scope="row">
          {row.name}
        </TableCell>
        <TableCell align="right">{row.calories}</TableCell>
        <TableCell align="right">{row.fat}</TableCell>
        <TableCell align="right">{row.carbs}</TableCell>
        <TableCell align="right">{row.protein}</TableCell>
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
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="h6" component="div" sx={{ p: 2 }}>
                  Sub Contents
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                  {' '}
                  New
                </Button>
              </Stack>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    {TABLE_HEAD.map((i, index) => (
                      <TableCell key={index}>{i?.label}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {row.history.map((historyRow) => (
                    <TableRow key={historyRow.date}>
                      <TableCell component="th" scope="row">
                        {historyRow.date}
                      </TableCell>
                      <TableCell>{historyRow.customerId}</TableCell>
                      <TableCell align="right">{historyRow.amount}</TableCell>
                      <TableCell align="right">
                        {Math.round(historyRow.amount * row.price * 100) / 100}
                      </TableCell>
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
  row: PropTypes.func,
};
