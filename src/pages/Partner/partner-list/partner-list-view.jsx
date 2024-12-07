import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { Tab, Tabs, Stack, alpha } from '@mui/material';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllPartner } from 'src/server/api/partner';
import { getExcelDetailsV2 } from 'src/server/api/excelDownload';

import Iconify from 'src/components/iconify';
import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import CreatePartnerDialog from 'src/sections/partner/CreatePartnerDialog';

import PartnerPage from './Partner';
import SubPartnerPage from './subPartnerList';

// ----------------------------------------------------------------------

export default function PartnersList() {
  const settings = useSettingsContext();
  const theme = useTheme();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const dispatch = useDispatch();

  const { partnerProfile, ExcelData } = useSelector((state) => ({
    partnerProfile: state.partner.profile?.findPartner,
    ExcelData: state.excel.ExcelData,
  }));

  const [sortTab, setSortTab] = useState('direct');
  const [searchText, setSearchText] = useState('');
  const [selectedPartnerType, setSelectedPartnerType] = useState();
  const [sort, setSort] = useState('');
  const [openCreatePartnerDialog, setOpenCreatePartnerDialog] = useState(false);

  const handleDeleteRows = () => {};

  const TABS = [];

  if (partnerProfile?.type !== 'affiliate') {
    TABS.push(
      {
        value: 'direct',
        label: 'Direct',
      },
      {
        value: 'subpartner',
        label: 'Subpartner',
      }
    );
  }

  useEffect(() => {
    const credentials = {
      module_type: 'partner',
      listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
      search: searchText,
      partner_type: selectedPartnerType?.value,
      type: sort,
      country: partnerProfile?.country?._id && partnerProfile?.country?._id,
      dispatch,
    };
    dispatch(getExcelDetailsV2(credentials));
  }, [dispatch, searchText, selectedPartnerType?.value, sort, partnerProfile, sortTab]);

  const filterData = {
    setSearchText,
    setSelectedPartnerType,
    setSort,
    sortTab,
  };

  const handleClose = () => {
    setOpenCreatePartnerDialog(false);
    const credentials = {
      limit: sessionStorage.getItem(`rowsPerPage_partner`),
      dispatch,
    };
    dispatch(getAllPartner(credentials));
  };

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Name', key: 'name' },
    { label: 'Email', key: 'email' },
    { label: 'Partner_code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Qualification', key: 'qualification' },
    { label: 'Type', key: 'type' },
  ];

  const excelDownloadData = map(ExcelData?.partners, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    email: item?.email,
    partner_code: item.partner_code,
    phone: item.phone,
    qualification: item?.qualification,
    type: item?.type,
  }));

  return (
    <>
      {openCreatePartnerDialog && (
        <CreatePartnerDialog
          setOpen={setOpenCreatePartnerDialog}
          open={openCreatePartnerDialog}
          handleClose={() => handleClose()}
        />
      )}
      <MetaHelmet title="Partners" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Partners"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Partners' }]}
          action={
            <Stack direction="row" spacing={1} pr={1}>
              {ExcelData && ExcelData?.partners && ExcelData?.partners?.length > 0 && (
                <Button
                  sx={{
                    borderRadius: '8px',
                    padding: '6px 16px',
                    fontSize: '14px',

                    backgroundColor: '#fda92d',
                    ':hover': { backgroundColor: '#B66816' },
                  }}
                >
                  <CSVLink
                    data={excelDownloadData}
                    headers={headers}
                    filename="Partner-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                    {ExcelData?.partners.length})
                  </CSVLink>
                </Button>
              )}
              {partnerProfile?.type !== 'sub_head' && (
                <Button
                  onClick={() => setOpenCreatePartnerDialog(true)}
                  variant="contained"
                  startIcon={<Iconify icon="eva:plus-fill" />}
                >
                  New Partner
                </Button>
              )}
            </Stack>
          }
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />

        <Card>
          {partnerProfile?.type !== 'affiliate' && (
            <Tabs
              value={sortTab}
              onChange={(e, newValue) => setSortTab(newValue)}
              sx={{
                px: 2.5,
                // mb: 2,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
              ))}
            </Tabs>
          )}
          {sortTab === 'direct' ? (
            <PartnerPage filterData={filterData} />
          ) : (
            <SubPartnerPage filterData={filterData} />
          )}
        </Card>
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
