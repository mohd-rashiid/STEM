// import { map } from 'lodash';
// import { CSVLink } from 'react-csv';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
// import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllResources } from 'src/server/api/resource';
// import { getExcelDetails } from 'src/server/api/excelDownload';

import {
  Box,
  Stack,
  TextField,
  Pagination,
  InputAdornment,
  CircularProgress,
  paginationClasses,
} from '@mui/material';

import Iconify from 'src/components/iconify';
import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import EmptyContent from 'src/components/empty-content/empty-content';

import ResourceItem from 'src/sections/Resource/resource-item';

// ----------------------------------------------------------------------

export default function ResourceLmsView() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const { loading, resources } = useSelector((state) => ({
    loading: state.resource.loading,
    resources: state.resource.resources,
  }));
  const identifier = 'resource';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [searchText, setSearchText] = useState();

  const [tableData, setTableData] = useState([]);
  const [pageResource, setPageResource] = useState(1);
  const totalResource = resources?.total;
  const totalResourceCount = Math.ceil(totalResource / 10);
  // const TABLE_HEAD = [
  //   { id: '', label: 'No.' },
  //   { id: 'createDate', label: 'Date' },
  //   { id: 'title', label: 'Title' },
  //   { id: 'category', label: 'Category' },
  //   { id: 'description', label: 'Description' },
  //   { id: '', label: '' },
  // ];

  useEffect(() => {
    const credentials = {
      page: table.page + 1,
      search: searchText || '',
      limit: storedRowsPerPage || table.rowsPerPage,
      dispatch,
    };
    dispatch(getAllResources(credentials));
  }, [dispatch, searchText, table.page, table.rowsPerPage, storedRowsPerPage]);

  useEffect(() => {
    setTableData(resources?.resources);
  }, [resources]);

  const handleDeleteRows = () => {};

  // const headers = [
  //   { label: 'sl', key: 'sl' },

  //   { label: 'Name', key: 'name' },
  //   { label: 'Partner Code', key: 'partner_code' },
  //   { label: 'Phone', key: 'phone' },
  //   { label: 'Email', key: 'email' },
  //   { label: 'Lab Model', key: 'lab_model' },
  //   { label: 'Partner', key: 'partner' },
  // ];

  // const excelDownloadData = map(ExcelData?.schools, (item, key) => ({
  //   ...item,
  //   sl: key,
  //   name: item.name,
  //   partner_code: item?.partner_code,
  //   phone: item.phone,
  //   email: item.email,
  //   lab_model: item?.lab_model?.title,
  //   partner: item?.partner?.name,
  // }));
  return (
    <>
      <MetaHelmet title="Resource" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        {/* <Card>
          <ResourceTableToolbar
            filters={sort}
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
            setSelectedCourse={setSelectedCourse}
            onFilters={(e, searchTextValue) => setSearchText(searchTextValue)}
            dateError={dateError}
            dateFilter={{ sate: sortDate, setSate: setSortDate }}
            category={category}
            setCategory={setCategory}
          />
        </Card> */}
        <Stack mt={3}>
          <TextField
            fullWidth
            className="small-select"
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search resource"
            sx={{ width: '30%' }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>
        {loading ? (
          <CircularProgress size={35} color="inherit" sx={{ display: 'flex', m: 'auto', mt: 1 }} />
        ) : (
          <Box
            gap={3}
            display="grid"
            mt={2}
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(5, 1fr)',
              lg: 'repeat(6, 1fr)',
            }}
          >
            {(tableData || []).map((row, index) => (
              <ResourceItem
                folder={row}
                index={index}
                // onEditRow={() => handleEditRow(row)}
                // onDeleteRow={() => handleDeleteRow(row)}
              />
            ))}
          </Box>
        )}
        {resources?.total <= 0 && <EmptyContent filled title="No Data" sx={{ py: 10 }} />}
        {resources?.total > 10 && (
          <Pagination
            onChange={(e, value) => setPageResource(value)}
            count={totalResourceCount}
            defaultValue={pageResource}
            sx={{
              mt: 2,
              [`& .${paginationClasses.ul}`]: {
                justifyContent: 'center',
              },
            }}
          />
        )}
      </Container>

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
