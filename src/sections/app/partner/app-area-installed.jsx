import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';
import ButtonBase from '@mui/material/ButtonBase';

import Iconify from 'src/components/iconify';
import Chart, { useChart } from 'src/components/chart';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { Grid } from '@mui/joy';
import Select from '@mui/material/Select';

// ----------------------------------------------------------------------

export default function AppAreaInstalled({
  selectedYear,
  handleYearChange,

  title,
  subheader,
  chart,
  ...other
}) {
  const theme = useTheme();

  const {
    colors = [
      ['#00A76F', ' #00A76F'],
      [theme.palette.primary.light, theme.palette.primary.main],
    ],
    categories,
    series,
    options,
  } = chart;

  const popover = usePopover();
  // const [selectedYear, setSelectedYear] = useState(series[0].year);
  // const [seriesData, setSeriesData] = useState('2019');
  const currentYear = new Date().getFullYear();
  const availableYears = Array.from({ length: currentYear - 2019 + 1 }, (_, index) => 2019 + index);
  const chartOptions = useChart({
    colors: colors.map((colr) => colr[1]),
    fill: {
      type: 'gradient',
      gradient: {
        colorStops: colors.map((colr) => [
          { offset: 0, color: colr[0], opacity: 1 },
          { offset: 100, color: colr[1], opacity: 1 },
        ]),
      },
    },
    xaxis: {
      categories,
    },
    ...options,
  });

  // const handleChangeSeries = useCallback(
  //   (newValue) => {
  //     popover.onClose();
  //     setSeriesData(newValue);
  //   },
  //   [popover]
  // );
  // const handleChangeYear = useCallback(
  //   (newValue) => {
  //     popover.onClose();
  //     setSelectedYear(newValue);
  //   },
  //   [popover]
  // );
  return (
    <>
      <Card {...other}>
        <CardHeader
          title={title}
          subheader={subheader}
          action={
            <Grid item xs={12}>
              <Box sx={{ mb: 2 }}>
                {/* <Typography variant="h6">Select Year:</Typography> */}
                <Select value={selectedYear} onChange={handleYearChange}>
                  {availableYears.map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
            </Grid>
            // <ButtonBase
            //   onClick={popover.onOpen}
            //   sx={{
            //     pl: 1,
            //     py: 0.5,
            //     pr: 0.5,
            //     borderRadius: 1,
            //     typography: 'subtitle2',
            //     bgcolor: 'background.neutral',
            //   }}
            // >
            //   {selectedYear}

            //   <Iconify
            //     width={16}
            //     icon={popover.open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
            //     sx={{ ml: 0.5 }}
            //   />
            // </ButtonBase>
          }
        />
        {/* 
        {series.map((item) => (
          <Box key={item.year} sx={{ mt: 3, mx: 3 }}>
            {item.year === seriesData && (
              <Chart
                dir="ltr"
                type="line"
                series={item.data}
                options={chartOptions}
                width="100%"
                height={265}
              />
            )}
          </Box>
        ))} */}
        <Box sx={{ mt: 3, mx: 3 }}>
          <Chart
            dir="ltr"
            type="line"
            series={series.find((item) => item.year === selectedYear)?.data || []}
            options={chartOptions}
            width="100%"
            height={265}
          />
        </Box>
      </Card>

      {/* <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 140 }}>
        {series.map((option) => (
          <MenuItem
            key={option.year}
            selected={option.year === selectedYear}
            // onClick={() => handleChangeYear(option.year)}
          >
            {option.year}
          </MenuItem>
        ))}
      </CustomPopover> */}
    </>
  );
}

AppAreaInstalled.propTypes = {
  chart: PropTypes.object,
  subheader: PropTypes.string,
  title: PropTypes.string,
  selectedYear: PropTypes.any,
  // availableYears: PropTypes.any,
  handleYearChange: PropTypes.any,
};
