import React from 'react';
import PropType from 'prop-types';
import { Link } from 'react-router-dom';

import { Check } from '@mui/icons-material';
import { Box, Card, Grid, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

const SessionsList = ({ sessionData }) => {
  const value = 1;
  return (
    <>
      <Typography fontSize={18} fontWeight={700} color="#212B36" pt="32px">
        Sessions
      </Typography>
      <Grid container spacing={1} mt="32px">
        {sessionData?.map((item, key) => (
          <Grid key={key} md="4">
            <Link to={paths?.dashboard?.session_view(item?.id)} style={{ textDecoration: 'none' }}>
              <Card sx={{ mr: '24px', mb: '24px', minHeight: '92px' }}>
                <Box display="flex" alignItems="center" justifyContent="space-between" m="24px">
                  <Typography fontWeight={600} fontSize={14}>
                    {item?.title}
                    <Typography fontSize={12} fontWeight={400} color="#919EAB">
                      {item?.completedPercentage} Completed
                    </Typography>
                  </Typography>
                  {item?.isCompleted && (
                    <Typography
                      fontWeight={700}
                      fontSize={13}
                      color="#22C55E"
                      display="flex"
                      alignItems="center"
                    >
                      <Check sx={{ color: '#22C55E', mr: '8px', width: '18px', height: '18px' }} />
                      Completed
                    </Typography>
                  )}
                  {!item?.isCompleted && (
                    <Button
                      size="small"
                      sx={{
                        border: '1px solid #919EAB52',
                        p: '4px',
                        fontWeight: 500,
                        fontSize: '13px',
                      }}
                    >
                      Mark as completed
                    </Button>
                  )}
                </Box>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default SessionsList;

SessionsList.propTypes = {
  sessionData: PropType.any,
};
