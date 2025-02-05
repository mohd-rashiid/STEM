import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';

import { useBoolean } from 'src/hooks/use-boolean';

import { isAfter } from 'src/utils/format-time';

// import { getExcelDetails } from 'src/server/api/excelDownload';
import { getAllSubPartnerSchool } from 'src/server/api/partner';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import {
  useTable,
  emptyRows,
  TableNoData,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import PartnerSchoolTableToolbar from 'src/sections/partnerSchool/partnerSchool-table-toolbar';
import PartnerSchoolSingleViewDialog from 'src/sections/partnerSchool/partner-school-single-view';
import DirectPartnerSchoolTableRow from 'src/sections/partnerSchool/directPartnerSchool-table-row';

// ----------------------------------------------------------------------

SubPartneredSchools.propTypes = {
  filterData: PropTypes.any,
};

export default function SubPartneredSchools({ filterData }) {
  const dispatch = useDispatch();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const { loading, subPartnerList, partnerProfile } = useSelector((state) => ({
    loading: state.partner.loading,
    partnerSchool: state.partner.partnerSchool,
    subPartnerList: state.partner.subPartnerSchool,
    ExcelData: state.excel.ExcelData,
    partnerProfile: state.partner.profile?.findPartner,
  }));

  const identifier = 'partnerSchool';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);
  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });

  const [partnerSchoolSingleViewDialog, setPartnerSchoolSingleViewDialog] = useState(false);
  const [partnerSchoolId, setPartnerSchoolId] = useState({});
  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [selectedPartner, setSelectedPartner] = useState('');

  const [tableData, setTableData] = useState([]);
  const totalPage = subPartnerList?.total;

  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'date', label: 'Date' },
    { id: 'name', label: 'Name' },
    { id: 'contact', label: 'Contact' },
    { id: 'labmodel', label: 'Lab Model' },
    { id: 'partner', label: 'Partner' },
    { id: '', label: '' },
  ];

  const handleEditClick = (row) => {
    if (row) {
      setPartnerSchoolId(row);
    }
    setPartnerSchoolSingleViewDialog(true);
  };
  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      date: sortDate,
      limit: storedRowsPerPage || table.rowsPerPage,
      partner: selectedPartner?.value,
      lab_model: selectedLabModel?.value,
      dispatch,
    };
    dispatch(getAllSubPartnerSchool(credentials));
  }, [
    dispatch,
    searchText,
    sortDate,
    selectedLabModel,
    table.page,
    table.rowsPerPage,
    storedRowsPerPage,
    partnerProfile?.type,
    selectedPartner?.value,
  ]);

  useEffect(() => {
    setTableData(subPartnerList?.schools || []);
  }, [subPartnerList]);

  const dateError = isAfter(sortDate.from, sortDate.to);

  const canReset = false;

  const notFound = (!tableData?.length && canReset) || !tableData?.length;

  const handleDeleteRows = () => {};

  // useEffect(() => {
  //   if (partnerProfile?.type !== 'affiliate') {
  //     const credentials = {
  //       module_type: 'school',
  //       date: sortDate,
  //       search: searchText,
  //       lab_model: selectedLabModel?.value,
  //       dispatch,
  //     };
  //     dispatch(getExcelDetails(credentials));
  //   }
  // }, [dispatch, partnerProfile?.type, searchText, selectedLabModel?.value, sortDate]);

  return (
    <>
      {partnerSchoolSingleViewDialog && (
        <PartnerSchoolSingleViewDialog
          isUpdate={partnerSchoolId}
          setPartnerSchoolId={setPartnerSchoolId}
          setOpen={setPartnerSchoolSingleViewDialog}
          open={partnerSchoolSingleViewDialog}
        />
      )}
      <PartnerSchoolTableToolbar
        isSearchAvailable
        setSelectedLabModel={setSelectedLabModel}
        setSelectedPartner={setSelectedPartner}
        onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
        dateError={dateError}
        dateFilter={{ date: sortDate, setDate: setSortDate }}
        filterData={filterData}
      />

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
                <IconButton color="primary" onClick={confirm.onTrue}>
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

            <TableBody>
              {(tableData || []).map((row, index) => (
                <DirectPartnerSchoolTableRow
                  page={table.page + 1}
                  rowsPerPage={storedRowsPerPage || table.rowsPerPage || 5}
                  index={index}
                  handleEditClick={handleEditClick}
                  key={row.id}
                  row={row}
                  loading={loading}
                  colSpan={TABLE_HEAD?.length}
                  tab={filterData?.sortTab}
                />
              ))}
            </TableBody>
            <TableEmptyRows
              height="500px"
              emptyRows={emptyRows(table.page, table.rowsPerPage, tableData?.length)}
            />

            <TableNoData notFound={notFound} />
          </Table>
        </Scrollbar>
      </TableContainer>

      <TablePaginationCustom
        count={totalPage || 0}
        page={table.page}
        rowsPerPage={storedRowsPerPage || table.rowsPerPage}
        onPageChange={table.onChangePage}
        onRowsPerPageChange={table.onChangeRowsPerPage}
        dense={table.dense}
        onChangeDense={table.onChangeDense}
        identifier={identifier}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            Are you sure want to delete <strong> {table.selected.length} </strong> items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirm.onFalse();
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}
