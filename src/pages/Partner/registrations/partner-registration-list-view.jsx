import moment from 'moment';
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

import DirectRegistrations from './Registrations';
import SubpartnerRegistrations from './SubpartnerRegistrations';

// ----------------------------------------------------------------------

export default function PartneredRegistrations() {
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
  const [otherProduct, setOtherProduct] = useState('');
  const [partner, setPartner] = useState('');
  const [payment, setPayment] = useState('');
  const [dateValueDownload, setDateValueDownload] = useState({ from: '', to: '' });

  const handleDeleteRows = () => {};

  const TABS = [];

  if (partnerProfile?.type !== 'affiliate' || partnerProfile?.type !== 'franchise') {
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
    if (partnerProfile?.type === 'country_head' || partnerProfile?.type === 'sub_head') {
      const credentials = {
        module_type: 'registration',
        listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
        search,
        otherProductId: otherProduct,
        partner,
        date: dateValueDownload,
        filterValue: payment,
        dispatch,
      };
      dispatch(getExcelDetailsV2(credentials));
    }
  }, [
    dateValueDownload,
    dispatch,
    otherProduct,
    partner,
    search,
    sortTab,
    payment,
    partnerProfile?.type,
  ]);

  const headers = [
    { label: 'Date', key: 'date' },
    { label: 'Name', key: 'name' },
    { label: 'Contact', key: 'contact' },
    { label: 'Email', key: 'email' },
    { label: 'Other Product', key: 'otherprouct' },
    { label: 'Status', key: 'status' },
    { label: 'Price', key: 'price' },
    { label: 'Offer Price', key: 'offer' },
    { label: 'Transaction Id', key: 'transaction_id' },
  ];

  const excelDownloadData = map(excelData?.registrations, (item, key) => ({
    ...item,
    sl: key + 1,
    date: moment(item?.createdAt).format('DD-MM-YYYY'),
    name: item?.name,
    email: item?.email,
    contact: item?.phone,
    otherprouct: item?.other_product?.title,
    status: item?.is_paid ? 'Paid' : 'Unpaid',
    price: item?.other_product?.price,
    offer: item?.other_product?.offer_price,
    transaction_id: item?.payment_transaction_id,
  }));

  const filterData = {
    setSearch,
    setOtherProduct,
    setPartner,
    setDateValueDownload,
    dateValueDownload,
    sortTab,
    payment,
    setPayment,
  };

  return (
    <>
      <MetaHelmet title="Registrations" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registrations"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Registrations' }]}
          action={
            <>
              {excelData && excelData?.registrations && excelData?.registrations?.length > 0 && (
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
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
              ))}
            </Tabs>
          )}
          {sortTab === 'direct' ? (
            <DirectRegistrations filterData={filterData} />
          ) : (
            <SubpartnerRegistrations filterData={filterData} />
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
