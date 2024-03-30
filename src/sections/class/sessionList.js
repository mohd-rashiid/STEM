import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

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

import { getAllSessions } from 'src/server/api/session';

import Iconify from 'src/components/iconify';
import TextMaxLine from 'src/components/text-max-line';

import session from '../../assets/labModel/session.png';

SessionList.propTypes = {
  handleEditSession: PropTypes.any,
};

export default function SessionList({ handleEditSession }) {
  const dispatch = useDispatch();

  const { sessionList } = useSelector((state) => ({
    loading: state.session.loading,
    sessionList: state.session.sessions,
  }));

  const [pageSession, setPageSession] = useState(1);
  const totalSessions = sessionList?.total;
  const sessionCount = Math.ceil(totalSessions / 10);

  useEffect(() => {
    const credentials = {
      page: pageSession,
      search: '',
      limit: 10,
      dispatch,
    };
    dispatch(getAllSessions(credentials));
  }, [dispatch, pageSession]);

  // const handleDelete = (id) => {
  //   const credentials = {
  //     sessionId:id,
  //     dispatch
  //   }
  //   dispatch(deleteSession(credentials))
  // }

  return (
    <>
      <Grid container spacing={1}>
        {sessionList &&
          sessionList?.sessions?.length > 0 &&
          sessionList?.sessions?.map((item, key) => (
            <Grid md="4" sm={6} xs={12}>
              <Card
                variant="outlined"
                key={key}
                sx={{ minWidth: 200, marginRight: '12px', marginTop: '20px', boxShadow: 'none' }}
              >
                <CardContent>
                  <Grid display="flex" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center">
                      <CardMedia
                        component="img"
                        image={session}
                        alt="green iguana"
                        sx={{ width: '64px', height: '64px' }}
                      />
                      <Stack ml="16px">
                        <Typography
                          fontSize={32}
                          fontWeight={600}
                          display="flex"
                          alignItems="center"
                        >
                          {item?.count}
                          <Typography fontSize={16} fontWeight={400} pl={1}>
                            {item?.title}
                          </Typography>
                        </Typography>
                        <TextMaxLine variant="caption" line={4}>
                          {item?.description}
                        </TextMaxLine>
                      </Stack>
                    </Box>
                    <Tooltip title="Edit">
                      <Iconify
                        onClick={() => handleEditSession(item)}
                        sx={{ cursor: 'pointer' }}
                        icon="solar:pen-bold"
                      />
                      {/* <Button onClick={()=> handleDelete(item?._id)}>Delete</Button> */}
                    </Tooltip>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>
      {sessionList?.total > 10 && (
        <Pagination
          onChange={(e, value) => setPageSession(value)}
          count={sessionCount}
          defaultValue={pageSession}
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
