import { useState } from 'react';
import { useTheme } from '@emotion/react';
import { useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { Tab, Tabs, alpha } from '@mui/material';
// import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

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

  const { partnerProfile } = useSelector((state) => ({
    partnerProfile: state.partner.profile?.findPartner,
  }));

  // const identifier = 'partnerSchool';
  const [sortTab, setSortTab] = useState('direct');

  // lab model
  // const [tableData, setTableData] = useState([]);
  // const totalPage = handleSchoolList()?.total;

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

  // const headers = [
  //   { label: 'sl', key: 'sl' },
  //   { label: 'Name', key: 'name' },
  //   { label: 'partner Code', key: 'partner_code' },
  //   { label: 'Phone', key: 'phone' },
  //   { label: 'Email', key: 'email' },
  //   { label: 'Lab Model', key: 'lab_model' },
  // ];

  // const excelDownloadData = map(ExcelData?.schools, (item, key) => ({
  //   ...item,
  //   sl: key,
  //   name: item.name,
  //   partner_code: item?.partner_code,
  //   phone: item.phone,
  //   email: item.email,
  //   lab_model: item?.lab_model?.title,
  // }));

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
          // action={
          //   <>
          //     {partnerProfile?.type !== 'affiliate' &&
          //       ExcelData &&
          //       ExcelData?.schools &&
          //       ExcelData?.schools?.length > 0 && (
          //         <Button
          //           sx={{
          //             borderRadius: '8px',
          //             padding: '6px 16px',
          //             fontSize: '14px',

          //             backgroundColor: '#fda92d',
          //             ':hover': { backgroundColor: '#B66816' },
          //           }}
          //         >
          //           <CSVLink
          //             data={excelDownloadData}
          //             headers={headers}
          //             filename="School List.csv"
          //             style={{
          //               textDecoration: 'none',
          //               color: 'white',
          //               display: 'flex',
          //               alignItems: 'center',
          //             }}
          //           >
          //             <CloudDownloadIcon sx={{ marginRight: '5px' }} /> Download (
          //             {ExcelData?.schools.length})
          //           </CSVLink>
          //         </Button>
          //       )}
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
                boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
              }}
            >
              {TABS?.map((tab) => (
                <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
              ))}
            </Tabs>
          )}
          {sortTab === 'direct' ? <DirectPartneredSchools /> : <SubPartneredSchools />}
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
