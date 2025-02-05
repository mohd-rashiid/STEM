import { map } from 'lodash';
import { CSVLink } from 'react-csv';
import { useTheme } from '@emotion/react';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { Tab, Tabs, alpha } from '@mui/material';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDate } from 'src/utils/format-time';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV2 } from 'src/server/api/excelDownload';

import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import DirectPartnerSaleListView from './DirectSaleListView';
import SubPartnerSaleListView from './subPartnerSaleListView ';

// ----------------------------------------------------------------------

export default function PartneredSales() {
  const settings = useSettingsContext();
  const theme = useTheme();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();
  const dispatch = useDispatch();

  const { partnerProfile, excelData } = useSelector((state) => ({
    partnerProfile: state.partner.profile?.findPartner,
    excelData: state.excel.ExcelData,
  }));

  const [sortTab, setSortTab] = useState('direct');
  const [search, setSearch] = useState('');
  const [partner, setPartner] = useState(null);
  const [sortValue, setSortValue] = useState('');
  const [saleTypeValue, setSaleTypeValue] = useState('');
  const [partnerType, setPartnerType] = useState('');
  const [date, setDate] = useState({
    from: '',
    to: '',
  });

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
    if (partnerProfile?.type !== 'affiliate') {
      const credentials = {
        module_type: 'sale',
        listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
        date,
        search,
        partner,
        partner_type: partnerType,
        status: sortValue,
        type: saleTypeValue,
        dispatch,
      };
      dispatch(getExcelDetailsV2(credentials));
    }
  }, [
    dispatch,
    partnerProfile?.type,
    saleTypeValue,
    partner,
    partnerType,
    sortValue,
    date,
    search,
    sortTab,
  ]);

  const getSaleItemDetails = (item) => {
    switch (item?.type) {
      case 'other':
        return {
          title: item?.other_product?.title,
          subtitle: 'Other Product',
        };

      case 'course':
        return {
          title: item?.course?.title,
          subtitle: 'Course',
        };

      case 'school':
        return {
          title: item?.school?.name,
          subtitle: 'School',
        };

      default:
        return '';
    }
  };

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Date', key: 'date' },
    { label: 'Item', key: 'item' },
    { label: 'Type', key: 'type' },
    { label: 'Amount', key: 'amount' },
    { label: 'Partner', key: 'partner' },
    { label: 'Status', key: 'status' },
  ];

  const excelDownloadData = map(excelData?.sales, (item, key) => ({
    // ...item,
    sl: key,
    date: fDate(item?.createdAt),
    item: getSaleItemDetails(item)?.title ?? '',
    type: item?.type ?? 'Other',
    amount: item?.amount ?? 0,
    partner: item?.partner?.name ?? '',
    status: item?.status,
  }));

  const filterData = {
    setSearch,
    setPartner,
    setSortValue,
    setSaleTypeValue,
    setPartnerType,
    setDate,
    date,
    sortTab,
  };

  return (
    <>
      <MetaHelmet title="Sale" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Sales"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Sales' }]}
          action={
            <>
              {excelData && excelData?.sales && excelData?.sales?.length > 0 && (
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
                    filename="Registration-List.csv"
                    style={{
                      textDecoration: 'none',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download ({excelData?.total})
                  </CSVLink>
                </Button>
              )}
            </>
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
                mb: 2,
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
              ))}
            </Tabs>
          )}
          {sortTab === 'direct' ? (
            <DirectPartnerSaleListView minimal filterData={filterData} />
          ) : (
            <SubPartnerSaleListView minimal filterData={filterData} />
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
