import PropTypes from 'prop-types';
import React, { useState } from 'react';

import { Box, Card, Grid, Button, Typography } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import Image from 'src/components/image';
import Label from 'src/components/label';
import EmptyContent from 'src/components/empty-content/empty-content';

import StudentCertificateDialog from 'src/sections/studentCertificate/StudentCertificateDialog';

const CertificateList = ({ materialData, page, setPage, total }) => {
  const mobile = useResponsive('down', 'md');
  const [openCertificateDialog, setOpenCertificateDialog] = useState(false);
  const [certificateUrl, setCertificateUrl] = useState({});

  const handleDownloadPDF = (data) => {
    if (data) {
      setOpenCertificateDialog(true);
      setCertificateUrl(data);
    }
  };

  return (
    <>
      {openCertificateDialog && (
        <StudentCertificateDialog
          open={openCertificateDialog}
          setOpen={setOpenCertificateDialog}
          certificateData={certificateUrl}
        />
      )}
      {materialData?.total <= 0 && <EmptyContent filled title="No Data" sx={{ py: 10 }} />}
      <Grid container spacing={2} mt="5px">
        {materialData?.studentCertificates?.map((item, key) => (
          <Grid key={key} item lg={6} md={6} xs={12}>
            {item?.image?.url && (
              <Card
                sx={{
                  p: 2,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'none',
                  border: '1px solid #F0F0F0',
                  '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
                }}
              >
                <Typography fontSize={16} mb={1} fontWeight={600} noWrap>
                  {item?.name}
                </Typography>
                <Box>
                  <Label
                    variant="soft"
                    sx={{
                      borderRadius: 3,
                      px: 1,
                      mb: 1,
                      color: '#637381',
                      textTransform: 'capitalize',
                      backgroundColor: '#EAF1FF',
                    }}
                  >
                    {item?.type}
                  </Label>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    mb: 1.5,
                  }}
                >
                  <Image
                    alt="Certificate Preview"
                    src={item?.image?.url || '/assets/images/placeholder.png'}
                    sx={{
                      width: '100%',
                      height: 'auto',
                      objectFit: 'contain',
                      borderRadius: 0.5,
                    }}
                  />
                </Box>
                <Button
                  fullWidth={mobile}
                  sx={{
                    border: '1px solid #919EAB52',
                    backgroundColor: '#fff',
                    color: '#000',
                    fontWeight: 700,
                    minWidth: 110,
                    borderRadius: 1,
                    px: 1,
                    py: 2,
                    '&:hover': { backgroundColor: '#fff' },
                  }}
                  onClick={() => handleDownloadPDF(item)}
                  variant="contained"
                  size="small"
                >
                  Download Certificate{' '}
                </Button>
              </Card>
            )}
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default CertificateList;

CertificateList.propTypes = {
  materialData: PropTypes.any,
  page: PropTypes.any,
  setPage: PropTypes.any,
  total: PropTypes.any,
};
