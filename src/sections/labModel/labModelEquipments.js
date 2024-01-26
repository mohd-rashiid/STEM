import PropType from 'prop-types';
import React, { useState } from 'react';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Box, Card, Grid, Button, CardMedia, Typography } from '@mui/material';

const LabModelEquipments = ({ labModelData }) => {
  const [isEquipments, setIsEquipments] = useState(true);

  return (
    <>
      <Box mt="40px" display="flex" justifyContent="space-between" alignItems="center">
        <Typography fontSize={18} fontWeight={700}>
          My Lab Name
          <Typography fontSize={14} fontWeight={400} color="#919EAB" pt="4px">
            6 Equipments
          </Typography>
        </Typography>
        <Button onClick={() => setIsEquipments(!isEquipments)}>
          {isEquipments ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </Button>
      </Box>
      {isEquipments && (
        <Grid container spacing={1} mt="32px" width="85%">
          {labModelData?.map((item, key) => (
            <Grid key={key} md="4">
              <Card
                sx={{
                  mr: '24px',
                  mb: '24px',
                  boxShadow: 'none',
                  border: '1px solid #F0F0F0',
                }}
              >
                <Box display="flex" alignItems="center">
                  <CardMedia component="img" src={item?.image} sx={{ objectFit: 'contain' }} />
                  <Typography fontSize={16} fontWeight={600} p="12px">
                    {item?.title}
                    <Typography fontSize={13} fontWeight={400} color="#919EAB" pt="8px">
                      {item?.description}
                    </Typography>
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default LabModelEquipments;

LabModelEquipments.propTypes = {
  labModelData: PropType.any,
};
