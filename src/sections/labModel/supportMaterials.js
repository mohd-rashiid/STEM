import PropType from 'prop-types';
import React, { useState } from 'react';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Box, Card, Grid, Button, MenuItem, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';
import { usePopover } from 'src/components/custom-popover';
import FileThumbnail from 'src/components/file-thumbnail/file-thumbnail';
import CustomPopover from 'src/components/custom-popover/custom-popover';

const SupportMaterials = ({ materialData }) => {
  const [isMaterials, setIsMaterials] = useState(true);
  const popover = usePopover();

  return (
    <>
      <Box mt="40px" display="flex" justifyContent="space-between" alignItems="center">
        <Typography fontSize={18} fontWeight={700}>
          Support Materials
          <Typography fontSize={14} fontWeight={400} color="#919EAB" pt="4px">
            6 Materials
          </Typography>
        </Typography>
        <Button onClick={() => setIsMaterials(!isMaterials)}>
          {isMaterials ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </Button>
      </Box>
      {isMaterials && (
        <Grid container spacing={1} mt="32px">
          {materialData?.map((item, key) => (
            <Grid key={key} md="6">
              <Card
                sx={{
                  mr: '24px',
                  mb: '24px',
                  boxShadow: 'none',
                  border: '1px solid #F0F0F0',
                }}
              >
                <Box p={3}>
                  <FileThumbnail file={item?.icon} />
                  <Typography fontSize={16} fontWeight={600} pt="8px">
                    {item?.title}
                  </Typography>
                  <Typography fontSize={13} fontWeight={400} pt="4px" color="#919EAB" width="58%">
                    {item?.description}
                  </Typography>
                </Box>
                <CustomPopover
                  open={popover.open}
                  onClose={popover.onClose}
                  arrow="right-top"
                  sx={{ width: 160 }}
                >
                  <MenuItem>
                    <Iconify icon="solar:share-bold" />
                    Share
                  </MenuItem>
                </CustomPopover>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default SupportMaterials;

SupportMaterials.propTypes = {
  materialData: PropType.any,
};
