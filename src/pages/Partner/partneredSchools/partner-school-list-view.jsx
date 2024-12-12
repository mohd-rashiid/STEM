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

import { getExcelDetailsV2 } from 'src/server/api/excelDownload';

import { useTable } from 'src/components/table';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import SubPartneredSchools from './sub-partner-schools';
import DirectPartneredSchools from './direct-partner-schools';

// ----------------------------------------------------------------------

export default function PartneredSchools() {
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
  const [dateValueDownload, setDateValueDownload] = useState({ from: '', to: '' });
  const [labModel, setLabModel] = useState('');
  const [partner, setPartner] = useState('');

  const handleDeleteRows = () => {};

  useEffect(() => {
    if (partnerProfile?.type !== 'affiliate') {
      const credentials = {
        module_type: 'school',
        listType: sortTab === 'direct' ? 'DIRECT' : 'SUB_PARTNER',
        date: dateValueDownload,
        partner,
        search,
        lab_model: labModel,
        dispatch,
      };
      dispatch(getExcelDetailsV2(credentials));
    }
  }, [dateValueDownload, dispatch, labModel, partnerProfile?.type, search, partner, sortTab]);

  const headers = [
    { label: 'sl', key: 'sl' },
    { label: 'Name', key: 'name' },
    { label: 'partner Code', key: 'partner_code' },
    { label: 'Phone', key: 'phone' },
    { label: 'Email', key: 'email' },
    { label: 'Lab Model', key: 'lab_model' },
  ];

  const excelDownloadData = map(excelData?.schools, (item, key) => ({
    ...item,
    sl: key,
    name: item.name,
    partner_code: item?.partner_code,
    phone: item.phone,
    email: item.email,
    lab_model: item?.lab_model?.title,
  }));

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

  const filterData = {
    setSearch,
    setDateValueDownload,
    setLabModel,
    setPartner,
    dateValueDownload,
    sortTab,
  };

  return (
    <>
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Partnered Schools"
          links={[
            {
              name: 'Dashboard',
              href: paths.dashboard.root,
            },

            {
              name: ' Partnered Schools',
            },
          ]}
          action={
            <>
              {partnerProfile?.type !== 'affiliate' &&
                excelData &&
                excelData?.schools &&
                excelData?.schools?.length > 0 && (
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
                      filename="School-List.csv"
                      style={{
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
                      {excelData?.schools.length})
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
            <DirectPartneredSchools filterData={filterData} />
          ) : (
            <SubPartneredSchools filterData={filterData} />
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
