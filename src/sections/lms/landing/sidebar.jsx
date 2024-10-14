import React from 'react';

import { Box, List, Stack, ListItem, Typography, ListItemText } from '@mui/material';

const Sidebar = () => {

  const courses = [
    'Stem Facilitator',
    'Grade 1-12',
    'Graduate courses',
    'Stem Facilitator',
    'Grade 1-12',
    'Internship Basic',
    'Internship Advanced',
    'AI & ML Courses',
    'Robotic Courses',
    'Stem Facilitator',
    'Internship Basic',
    'Stem Facilitator',
    'Emerging technologies',
    'STEM & Innovation Course',
    'Grade 1-12',
  ];

  return (
    <Box
      sx={{
        height: { md: 560 },
        py: { xs: 10, md: 0 },
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Stack
        variant="permanent"
        anchor="left"
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ padding: '16px', color: 'gray' }}>
            Select your courses
          </Typography>
          <List>

            {courses.map((course, index) => (
              <ListItem key={index}>
                <ListItemText sx={{ color: '#1A447B' }} primary={course} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Stack>
    </Box>
  );
};

export default Sidebar;
