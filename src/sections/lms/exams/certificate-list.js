import React from 'react';
import PropType from 'prop-types';
// import { Link } from 'react-router-dom';

import { Box, Card, Grid, Stack, Button, Typography } from '@mui/material';
import CloudDownloadRoundedIcon from '@mui/icons-material/CloudDownloadRounded';

// import { paths } from 'src/routes/routes/paths';

import { useResponsive } from 'src/hooks/use-responsive';

import { fDate } from 'src/utils/format-time';

import { colors } from 'src/theme/colors';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';
import EmptyContent from 'src/components/empty-content/empty-content';

const CertificateList = ({ materialData }) => {
  const mobile = useResponsive('down', 'md');

  return (
    <>
      {materialData?.total <= 0 && (
       <EmptyContent filled title="No Data" sx={{ py: 10 }} />
      )}
      <Grid container spacing={mobile ? 0 : 1} mt="5px">
        {materialData?.studentCertificates?.map((item, key) => (
          <Grid key={key} md="4" item sm={12} sx={{ width: mobile && '100%' }}>
            {/* <Link
              key={key}
              to={paths?.dashboard?.lab_single(item?._id)}
              style={{ textDecoration: 'none' }}
            > */}
            <Card
              sx={{
                pb: mobile && 2,
                mr: mobile ? 0 : '24px',
                mb: '24px',
                boxShadow: 'none',
                border: '1px solid #F0F0F0',
                display: 'flex',
                alignItems: mobile ? 'end' : 'center',
                justifyContent: 'space-between',
                flexDirection: mobile ? 'column' : 'row',
              }}
            >
              <Stack direction="row" alignItems="center">
                <Box
                  sx={{
                    p: 0,
                    ml: 1,
                    transform: 'scale(1.6)',
                    width: '50px',
                    height: '50px',
                  }}
                >
                  <Image
                    alt="file preview"
                    src="/assets/images/lms/medallions.png"
                    sx={{
                      width: 1,
                      height: 1,
                      borderRadius: 1,
                    }}
                  />
                </Box>{' '}
                <Box p={2}>
                  <Typography fontSize={16} mb={1} fontWeight={600}>
                    {item?.student_exam?.exam?.title}
                  </Typography>
                  <TextMaxLine line={3} variant="body2" sx={{ color: 'text.secondary' }}>
                    Issued on {fDate(item?.createdAt)}
                  </TextMaxLine>
                </Box>
              </Stack>

              <Button
                sx={{
                  borderRadius: 100,
                  backgroundColor: colors.stem_blue,
                  color: '#fff',
                  fontWeight: 400,
                  minWidth: 110,
                  px: 1,
                  mr: 1,
                }}
                color="info"
                variant="contained"
                size="small"
                startIcon={<CloudDownloadRoundedIcon fontSize="small" />}
              >
                Download
              </Button>
            </Card>
            {/* </Link> */}
          </Grid>
        ))}
      </Grid>
      {/* <Pagination
        onChange={(e, value) => setPage(value)}
        count={totalCertificatePages}
        defaultValue={page}
        sx={{
          mt: 8,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
        }}
      /> */}
    </>
  );
};

export default CertificateList;

CertificateList.propTypes = {
  materialData: PropType.any,
};
