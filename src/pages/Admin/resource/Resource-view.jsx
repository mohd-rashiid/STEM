import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { isAfter } from 'src/utils/format-time';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { deleteResource, getAllResources } from 'src/server/api/resource';
// import { getExcelDetails } from 'src/server/api/excelDownload';

import { Box, Pagination, CircularProgress, paginationClasses } from '@mui/material';

import { usePermission } from 'src/hooks/useHandlePermission';

import Iconify from 'src/components/iconify';
import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import EmptyContent from 'src/components/empty-content/empty-content';

import ResourceItem from 'src/sections/Resource/resource-item';
import ResourceCrudDialog from 'src/sections/Resource/ResourceCrud';
import DeleteConfirmDialog from 'src/sections/common/DeleteConfirm';
import ResourceTableToolbar from 'src/sections/Resource/resource-table-toolbar';

// ----------------------------------------------------------------------

export default function ResourceView() {
  const dispatch = useDispatch();
  const settings = useSettingsContext();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const { isCreateAllowed, isDeleteAllowed, isUpdateAllowed } = usePermission('RESOURCES');

  const [selectedCourse, setSelectedCourse] = useState('');

  const { loading, resources } = useSelector((state) => ({
    loading: state.resource.loading,
    resources: state.resource.resources,
  }));
  const identifier = 'resource';
  const storedRowsPerPage = sessionStorage.getItem(`rowsPerPage_${identifier}`);

  const [openResourceDialog, setOpenResourceDialog] = useState(false);
  const [openDeleteConfirmDialog, setOpenDeleteConfirmDialog] = useState(false);
  const [resourceData, setResourceData] = useState({});
  const [category, setCategory] = useState('');
  const [fileType, setSlectedFiletype] = useState('');
  const [platFormTypeType, setSlectedPlatFormType] = useState('');

  const [searchText, setSearchText] = useState();
  const [sortDate, setSortDate] = useState({
    from: '',
    to: '',
  });
  const sort = 'all';
  // lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');

  const [tableData, setTableData] = useState([]);
  const [pageResource, setPageResource] = useState(1);
  const totalResource = resources?.total;
  const totalResourceCount = Math.ceil(totalResource / 18);
  const TABLE_HEAD = [
    { id: '', label: 'No.' },
    { id: 'createDate', label: 'Date' },
    { id: 'title', label: 'Title' },
    { id: 'category', label: 'Category' },
    { id: 'description', label: 'Description' },
    { id: '', label: '' },
  ];

  if (category === 'school') {
    TABLE_HEAD.splice(4, 0, { id: 'labModel', label: 'Lab Model' });
  }
  if (category === 'course') {
    TABLE_HEAD.splice(4, 0, { id: 'course', label: 'Course' });
  }
  if (category === 'exam') {
    TABLE_HEAD.splice(4, 0, { id: 'exam', label: 'Exam' });
  }

  // console.log('category>>>>>>>>>>>', category);

  useEffect(() => {
    let file_Type;

    if (fileType) {
      file_Type = fileType.value.toUpperCase();
    }
    // let platform_Type;

    // if (platFormTypeType) {
    //   platform_Type = platFormTypeType.va                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  lue;
    // }
    // console.log('platform_Type', platFormTypeType);
    const credentials = {
      page: pageResource,
      search: searchText || '',
      limit: 18,
      dispatch,
      category: category?.value,
      fileType: file_Type,
      Platform: platFormTypeType,
      labModel: selectedLabModel?.value,
      course: selectedCourse?.value,
    };

    dispatch(getAllResources(credentials));
  }, [
    dispatch,
    searchText,
    pageResource,
    table.rowsPerPage,
    storedRowsPerPage,
    category,
    fileType,
    selectedLabModel?.value,
    selectedCourse?.value,
    platFormTypeType,
  ]);

  useEffect(() => {
    setTableData(resources?.resources);
  }, [resources]);

  console.log('resorstas ta ble data');

  const dateError = isAfter(sortDate.from, sortDate.to);

  const handleDeleteRow = (item) => {
    setResourceData(item);
    setOpenDeleteConfirmDialog(true);
  };

  const handleDeleteRows = () => {};

  const handleCloseDeleteDialog = () => {
    setOpenDeleteConfirmDialog(false);
  };

  const handleEditRow = (item) => {
    console.log('item', item);

    setOpenResourceDialog(true);
    setResourceData(item);
  };

  const handleDeleteConfirmClick = () => {
    const credentials = {
      dispatch,
      resourceId: resourceData?._id,
      handleCloseDeleteDialog,
    };
    dispatch(deleteResource(credentials));
  };
  return (
    <>
      <MetaHelmet title="Resource" />

      {openResourceDialog && (
        <ResourceCrudDialog
          setOpen={setOpenResourceDialog}
          open={openResourceDialog}
          isUpdate={resourceData}
          setResourceData={setResourceData}
          setCategory={setCategory}
        />
      )}

      <DeleteConfirmDialog
        onConfirmClick={handleDeleteConfirmClick}
        setOpen={setOpenDeleteConfirmDialog}
        open={openDeleteConfirmDialog}
        title="Resource"
      />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Resources"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: 'Resource',
            },
          ]}
          action={
            <Stack flexDirection="row" spacing={2} alignItems="center">
              {isCreateAllowed && (
                <Button
                  onClick={() => setOpenResourceDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" />}
                >
                  Add Resource
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          <ResourceTableToolbar
            resourcesCount={resources?.resourceSortCounts}
            filters={sort}
            isSearchAvailable
            selectedLabModel={selectedLabModel}
            setSelectedLabModel={setSelectedLabModel}
            setSelectedCourse={setSelectedCourse}
            onFilters={(e, searchTextValue) => {
              setSearchText(searchTextValue);
              setPageResource(1);
            }}
            dateError={dateError}
            dateFilter={{ sate: sortDate, setSate: setSortDate }}
            category={category}
            setCategory={setCategory}
            setSlectedFiletype={setSlectedFiletype}
            setSlectedPlatFormType={setSlectedPlatFormType}
            platFormTypeType={platFormTypeType}
            setPageResource={setPageResource}
          />
        </Card>
        {loading ? (
          <Stack height="350px" alignItems="center" justifyContent="center">
            <Box display="flex" justifyContent="center" alignItems="center">
              <CircularProgress
                size={35}
                color="inherit"
                sx={{ display: 'flex', m: 'auto', mt: 1 }}
              />
            </Box>
          </Stack>
        ) : (
          <Box
            gap={3}
            display="grid"
            // sx={{ minHeight: '400px' }}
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
                isDeleteAllowed={isDeleteAllowed}
                isUpdateAllowed={isUpdateAllowed}
                folder={row}
                index={index}
                onEditRow={() => handleEditRow(row)}
                onDeleteRow={() => handleDeleteRow(row)}
              />
            ))}
          </Box>
        )}
        {resources?.total <= 0 && <EmptyContent filled title="No Resources" sx={{ py: 6 }} />}
        {resources?.total > 18 && (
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
