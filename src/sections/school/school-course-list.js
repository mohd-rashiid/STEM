import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Tab, Tabs, Card, alpha, Table, Paper, useTheme, TableRow, TableBody, TableCell, CardContent, CircularProgress } from '@mui/material';

import { getAllSchoolCourse } from 'src/server/api/schoolCourse';

import Label from 'src/components/label'; 
import Scrollbar from 'src/components/scrollbar';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import SchoolCourseTableRow from './school-course-table-row';
import SchoolCourseTableToolbar from './school-course-table-toolbar';

export default function SchoolCourseList({ Id }) {
  const [sort, setSort] = useState('all');
  const dispatch = useDispatch();

  const { loading, schoolCourse } = useSelector((state) => ({
    loading: state.schoolCourse.loading,
    schoolCourse: state.schoolCourse.schoolCourse, 
  }));

  const theme = useTheme();
  const table = useTable(); 

  console.log('school courses', schoolCourse);

  const totalPage = schoolCourse?.total || 0;
  
  const tableData = schoolCourse?.schoolCourses || []; 

  const TABLE_HEAD = [
    { id: 'coursename', label: 'Course Name' },
    { id: 'class', label: 'Class' },
    { id: 'division', label: 'Division' },
    { id: 'progress', label: 'Progress' },
    { id: 'status', label: 'Status' },
  ];

  const TABS = [
    { value: 'all', label: 'All', color: 'info' },
    { value: 'notstarted', label: 'Not Started', color: 'error' },
    { value: 'ongoing', label: 'Ongoing', color: 'success' },
    { value: 'completed', label: 'Completed', color: 'info' },
  ];

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      limit: table.rowsPerPage,
      sort,
      Id,
    };
    dispatch(getAllSchoolCourse(credentials));
  }, [
    dispatch,
    table.page,
    table.rowsPerPage,
    sort,
    Id,
  ]);

  return (
    <Card
      sx={{
        boxShadow: theme.shadows[1], 
        borderRadius: 2, 
      }}
    >
      <CardContent sx={{ p: 0 }}> 
        <Tabs
          value={sort}
          onChange={(e, newValue) => setSort(newValue)}
          sx={{
            mb: 1,
            boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
            px: 2.5, 
          }}
        >
          {TABS.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              iconPosition="end"
              icon={<Label color={tab.color} />}
              sx={{marginRight:'10px'}}
            />
          ))}
        </Tabs>

        {/* Toolbar with filters and actions */}
        <SchoolCourseTableToolbar />

        <Scrollbar>
          <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
            {/* Table Head */}
            <TableHeadCustom
              order={table.order}
              orderBy={table.orderBy}
              headLabel={TABLE_HEAD}
              rowCount={tableData.length}
              numSelected={table.selected.length}
              onSort={table.onSort}
            />

            {/* Table Body */}
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell align="center" colSpan={TABLE_HEAD.length} sx={{ py: 3 }}>
                    <Paper sx={{ textAlign: 'center' }}>
                      <CircularProgress color="warning" />
                    </Paper>
                  </TableCell>
                </TableRow>
              ) : (
                tableData.map((row) => (
                  <SchoolCourseTableRow key={row.id} row={row} />
                ))
              )}

              {!loading && tableData.length === 0 && (
                <TableRow>
                  <TableCell align="center" colSpan={TABLE_HEAD.length}>
                    <TableNoData />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Scrollbar>

        <TablePaginationCustom
          count={totalPage}
          page={table.page}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
          dense={table.dense}
          onChangeDense={table.onChangeDense}
        />
      </CardContent>
    </Card>
  );
}

SchoolCourseList.propTypes = {
  Id: PropTypes.string.isRequired, 
};
