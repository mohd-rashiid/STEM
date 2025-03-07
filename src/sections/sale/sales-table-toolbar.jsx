import PropTypes from 'prop-types';
import { useTheme } from '@emotion/react';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { Tab, Tabs, alpha } from '@mui/material';

import Label from 'src/components/label';

import { useDevice } from '../landingPage/hooks/useResponsive';

// ----------------------------------------------------------------------

export default function SalesTableToolbar({ saleFilters }) {
  const theme = useTheme();
  const { isMobile } = useDevice();

  const { saleList, sort, handleChangeTab, sortDate, setSortDate, handleSetPage } = saleFilters;

  const handleDateFrom = (value) => {
    handleSetPage();
    setSortDate({
      ...sortDate,
      from: value,
    });
  };

  const handleDateTo = (value) => {
    handleSetPage();
    setSortDate({
      ...sortDate,
      to: value,
    });
  };

  const TABS = [
    { label: 'All', value: '', color: 'default', count: saleList?.saleCounts?.AllSalesCount ?? 0 },
    {
      label: 'School Lab',
      value: 'school',
      count: saleList?.saleCounts?.schoolSalesCount ?? 0,
    },
    {
      label: 'Course',
      value: 'course',
      count: saleList?.saleCounts?.courseSalesCount ?? 0,
    },
    {
      label: 'Other Product',
      value: 'other',
      count: saleList?.saleCounts?.otherSalesCount ?? 0,
    },
    {
      label: 'Partnership',
      value: 'partnership',
      count: saleList?.saleCounts?.partnershipSalesCount ?? 0,
    },
  ];

  return (
    <>
      <Stack position="relative">
        <Tabs
          value={sort}
          onChange={(e, newValue) => handleChangeTab(newValue)}
          sx={{
            px: isMobile ? 1 : 2.5,
            boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
          }}
        >
          {TABS?.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              iconPosition="end"
              icon={
                <Label
                  variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                  color={tab.color || 'warning'}
                >
                  {tab.count}
                </Label>
              }
            />
          ))}
        </Tabs>
        {!isMobile && (
          <Label
            variant="filled"
            sx={{
              textTransform: 'capitalize',
              backgroundColor: '#00A76F',
              position: 'absolute',
              top: 10,
              right: 20,
            }}
          >{`Total ${sort} Sale Value: ₹ ${saleList?.totalSalesAmount || 0}`}</Label>
        )}
      </Stack>
      {isMobile && (
        <Stack mt={2} direction="row" justifyContent="end">
          <Label
            variant="filled"
            sx={{
              textTransform: 'capitalize',
              backgroundColor: '#00A76F',
              position: 'absolute',
              top: 20,
              right: 20,
            }}
          >{`Total ${sort} Sale Value: ₹ ${saleList?.totalSalesAmount || 0}`}</Label>
        </Stack>
      )}
      <Stack direction="row" spacing={2} p={2}>
        <TextField
          name="date"
          label="From Date"
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
          onChange={(e) => handleDateFrom(e.target.value)}
        />
        <TextField
          name="date"
          label="To Date"
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
          onChange={(e) => handleDateTo(e.target.value)}
        />
      </Stack>
    </>
  );
}

SalesTableToolbar.propTypes = {
  saleFilters: PropTypes.any,
};
