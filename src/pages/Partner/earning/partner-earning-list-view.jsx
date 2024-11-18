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

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getExcelDetailsV2 } from 'src/server/api/excelDownload';

import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import DirectEarningList from './directEarningList';
import SubPartnerEarningList from './subPartnerEarningList';

// ----------------------------------------------------------------------

export default function PartneredEarnings() {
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
        module_type: 'earning',
        listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
        date,
        search,
        partner,
        partner_type: partnerType,
        sort: sortValue,
        dispatch,
      };
      dispatch(getExcelDetailsV2(credentials));
    }
  }, [dispatch, partnerProfile?.type, partner, partnerType, sortValue, date, search, sortTab]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Commission Amount', key: 'commission_amount' },
    { label: 'Commission Percentage', key: 'commission_percentage' },
    { label: 'Status', key: 'status' },
    { label: 'Total Price', key: 'total_price' },
    { label: 'Sale Type', key: 'type' },
  ];

  const excelDownloadData = map(excelData?.earnings, (item, key) => ({
    ...item,
    sl: key,
    commission_amount: item.commission_amount,
    commission_percentage: item?.commission_percentage,
    status: item.status,
    total_price: item.total_price,
    type: item?.sale?.type,
  }));

  const filterData = {
    setSearch,
    setPartner,
    setSortValue,
    setPartnerType,
    setDate,
    date,
    sortTab,
  };

  return (
    <>
      <MetaHelmet title="Earning" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Earnings"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Earnings' }]}
          action={
            <>
              {excelData && excelData?.earnings && excelData?.earnings?.length > 0 && (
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
            <DirectEarningList filterData={filterData} />
          ) : (
            <SubPartnerEarningList filterData={filterData} />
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
