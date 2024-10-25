import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useTheme } from '@emotion/react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { Tab, Tabs, alpha } from '@mui/material';
// import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import PartnerPage from './Partner';
import SubPartnerPage from './subPartnerList';

// ----------------------------------------------------------------------

export default function PartnersList() {
  const settings = useSettingsContext();
  const theme = useTheme();
  const table = useTable({ defaultOrderBy: 'createdAt' });
  const confirm = useBoolean();

  const { partnerProfile } = useSelector((state) => ({
    partnerProfile: state.partner.profile?.findPartner,
  }));

  const [sortTab, setSortTab] = useState('direct');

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

  // useEffect(() => {
  //   if (partnerProfile?.type !== 'affiliate') {
  //     const credentials = {
  //       module_type: 'partner',
  //       listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
  //       sort: sortValue,
  //       search,
  //       partner_type: partnerType,
  //       dispatch,
  //     };
  //     dispatch(getExcelDetails(credentials));
  //   }
  // }, [dispatch, partnerProfile?.type, partner, partnerType, sortValue, search, sortTab]);

  // const headers = [
  //   { label: 'sl', key: 'sl' },
  //   { label: 'Name', key: 'name' },
  //   { label: 'Email', key: 'email' },
  //   { label: 'Partner_code', key: 'partner_code' },
  //   { label: 'Phone', key: 'phone' },
  //   { label: 'Qualification', key: 'qualification' },
  //   { label: 'Type', key: 'type' },
  // ];

  // const excelDownloadData = map(excelData?.partners, (item, key) => ({
  //   ...item,
  //   sl: key,
  //   name: item.name,
  //   email: item?.email,
  //   partner_code: item.partner_code,
  //   phone: item.phone,
  //   qualification: item?.qualification,
  //   type: item?.type,
  // }));

  return (
    <>
      <MetaHelmet title="Partners" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Partners"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Partners' }]}
          // action={
          //   <>
          //     {excelData && excelData?.partners && excelData?.partners?.length > 0 && (
          //       <Button
          //         sx={{
          //           borderRadius: '8px',
          //           padding: '6px 16px',
          //           fontSize: '14px',

          //           backgroundColor: '#fda92d',
          //           ':hover': { backgroundColor: '#B66816' },
          //         }}
          //       >
          //         <CSVLink
          //           data={excelDownloadData}
          //           headers={headers}
          //           filename="Registration-List.csv"
          //           style={{
          //             textDecoration: 'none',
          //             color: 'white',
          //             display: 'flex',
          //             alignItems: 'center',
          //           }}
          //         >
          //           <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download ({excelData?.total})
          //         </CSVLink>
          //       </Button>
          //     )}
          //   </>
          // }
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
          {sortTab === 'direct' ? <PartnerPage /> : <SubPartnerPage />}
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
