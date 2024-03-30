import PropTypes from 'prop-types';

import {
  Box,
  Card,
  Grid,
  Stack,
  Tooltip,
  CardMedia,
  Typography,
  Pagination,
  CardContent,
  paginationClasses,
} from '@mui/material';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';

import classIcon from '../../assets/labModel/file.png';

ClassData.propTypes = {
  classes: PropTypes.any,
  handleEditClass: PropTypes.any,
  page: PropTypes.any,
  setPage: PropTypes.any,
  total: PropTypes.any,
};

export default function ClassData({ classes, handleEditClass, page, setPage, total }) {
  return (
    <>
      <Grid container spacing={1}>
        {classes &&
          classes?.classes?.length > 0 &&
          classes?.classes?.map((item, key) => (
            <Grid lg="4" md="4" sm="6" xs="12">
              <Card
                variant="outlined"
                key={key}
                sx={{ minWidth: 244, marginRight: '24px', marginTop: '40px', boxShadow: 'none' }}
              >
                <CardContent>
                  <Grid display="flex" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center">
                      <CardMedia
                        component="img"
                        image={classIcon}
                        alt="green iguana"
                        sx={{ width: '24px', height: '24px' }}
                      />
                      <Stack ml="16px">
                        <Typography fontSize={16} fontWeight={600}>
                          {item?.title}
                        </Typography>
                        <TextMaxLine variant="caption" line={4}>
                          {item?.description}
                        </TextMaxLine>
                      </Stack>
                    </Box>
                    <Tooltip title="Edit">
                      <Iconify
                        onClick={() => handleEditClass(item)}
                        sx={{
                          cursor: 'pointer',
                          width: item?.description?.length >= 50 ? '100px' : '20px',
                        }}
                        icon="solar:pen-bold"
                      />
                    </Tooltip>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>
      {classes?.total > 20 && (
        <Pagination
          onChange={(e, value) => setPage(value)}
          count={total}
          defaultValue={page}
          sx={{
            mt: 8,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
          }}
        />
      )}
    </>
  );
}
