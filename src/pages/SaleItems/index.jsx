import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import { alpha, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/routes/paths';

import Label from 'src/components/label';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import SchoolView from './School';
import CourseListView from './CourseListView';

export default function SaleItemsListView() {
  const theme = useTheme();
  const settings = useSettingsContext();
  const [sort, setSort] = useState('school');

  const TABS = [
    {
      value: 'school',
      label: 'School',
      color: 'info',
    },
    {
      value: 'course',
      label: 'Course',
      color: 'success',
    },
    // {
    //   value: 'kit',
    //   label: 'Kit',
    //   color: 'success',
    // },
  ];

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },

          {
            name: 'Sale Item',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <Card>
        <Tabs
          value={sort}
          onChange={(e, newValue) => setSort(newValue)}
          sx={{
            mb: 2,
            px: 2.5,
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
                tab.count ? (
                  <Label
                    variant={((tab.value === 'all' || tab.value === sort) && 'filled') || 'soft'}
                    color={tab.color}
                  >
                    {tab.count}
                  </Label>
                ) : (
                  ''
                )
              }
            />
          ))}
        </Tabs>

        {sort === 'school' && <SchoolView />}
        {sort === 'course' && <CourseListView minimal />}
      </Card>
    </Container>
  );
}
