import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import Masonry from 'react-masonry-css';

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Card, Grid, Stack, Dialog, Typography, DialogContent } from '@mui/material';

import { colors } from 'src/theme/colors';

LabModelViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  data: PropTypes.any,
};

export default function LabModelViewDialog({ open, setOpen, data }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleClose = () => {
    setOpen(false);
  };

  const breakpointColumnsObj = {
    default: 2,
    700: 1,
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="testnew"
        sx={{ maxWidth: '100%' }}
      >
        {/* <DialogTitle id="responsive-dialog-title">
          Lab Model Details
        </DialogTitle> */}
        <DialogContent sx={{ minWidth: '600px', py: 3 }}>
          <Typography variant="h5" display="flex" alignItems="center">
            {data?.title}
          </Typography>
          <Typography variant="caption">{data?.description}</Typography>
          <Typography pt={3} pb={1} variant="h6" color={colors.secondary_1}>
            Equipments
          </Typography>
          <Stack mx={5}>
          <Grid item container spacing={2}>
            <Masonry
              breakpointCols={breakpointColumnsObj}
              className="my-masonry-grid"
              style={{ display: 'flex', width: '100%' }}
              columnClassName="my-masonry-grid_column"
            >
              {data?.equipment_list?.map((item, key) => (
                <Grid item md="12" my="15px" mx="10px">
                  <Card key={key} sx={{ p: 2 }}>
                    <Typography fontSize={18}>{item?.name}</Typography>
                    <Typography variant="caption">{item?.description}</Typography>
                  </Card>
                </Grid>
              ))}
            </Masonry>
            {data?.equipment_list?.length <= 0 && (
              <Typography width="100%" textAlign="center" pt={2} color="#2196f3">
                No Equipments Yet !
              </Typography>
            )}
          </Grid>
          </Stack>
        </DialogContent>
      </Dialog>
    </div>
  );
}
