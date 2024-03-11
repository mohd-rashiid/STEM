import { useEffect } from 'react';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import Masonry from 'react-masonry-css';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Card, Grid, Dialog, Typography, DialogContent } from '@mui/material';

// import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllCourses } from 'src/server/api/courses';

import Label from 'src/components/label';

LabModelViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  data: PropTypes.any,
};

export default function LabModelViewDialog({ open, setOpen, data }) {
  console.log(data);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleClose = () => {
    setOpen(false);
  };
  const dispatch = useDispatch();
  const { courseList } = useSelector((state) => ({
    courseList: state.Course.course,
  }));

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      dispatch,
      limit: 10,
      labModel: data?._id,
    };
    dispatch(getAllCourses(credentials));
  }, [data?._id, dispatch]);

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
        sx={{ maxWidth: '80%' }}
      >
        {/* <DialogTitle id="responsive-dialog-title">
          Lab Model Details
        </DialogTitle> */}
        <DialogContent sx={{ minWidth: '600px', py: 3 }}>
          <Typography variant="h5" display="flex" alignItems="center">
            {data?.title}
            <Label variant="filled" color="warning" ml={1}>
              {data?.lab_cost}
            </Label>
          </Typography>
          <Typography variant="caption">{data?.description}</Typography>
          <Typography pt={2} pb={1} variant="h6">
            Equipments
          </Typography>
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
          <Typography pt={2} pb={1} variant="h6">
            Courses
          </Typography>
          <Grid item container spacing={2}>
            <Masonry
              breakpointCols={breakpointColumnsObj}
              className="my-masonry-grid"
              style={{ display: 'flex' }}
              columnClassName="my-masonry-grid_column"
            >
              {courseList?.courses?.map((item, key) => (
                <Grid item md="12" my="15px" mx="10px">
                  <Card key={key} sx={{ p: 2 }}>
                    <Typography fontSize={18}>{item?.title}</Typography>
                    <Typography variant="caption">{item?.description}</Typography>
                  </Card>
                </Grid>
              ))}
            </Masonry>
            {courseList?.courses?.length <= 0 && (
              <Typography width="100%" textAlign="center" pt={2} color="#2196f3">
                No Courses Yet !
              </Typography>
            )}
          </Grid>
        </DialogContent>
      </Dialog>
    </div>
  );
}
