import PropType from 'prop-types';
import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// eslint-disable-next-line import/no-extraneous-dependencies
// import jsPDF from 'jspdf';

import CloudDownloadRoundedIcon from '@mui/icons-material/CloudDownloadRounded';
import {
  Box,
  Card,
  Grid,
  Stack,
  Button,
  Typography,
  Pagination,
  paginationClasses,
} from '@mui/material';

// import { paths } from 'src/routes/routes/paths';

import { useResponsive } from 'src/hooks/use-responsive';

import { fDate } from 'src/utils/format-time';

import { colors } from 'src/theme/colors';
// import backgroundImage from 'src/assets/Dashboard/certificate.png';

import Image from 'src/components/image';
import EmptyContent from 'src/components/empty-content/empty-content';

import StudentCertificateDialog from 'src/sections/studentCertificate/StudentCertificateDialog';

const CertificateList = ({ materialData, page, setPage, total }) => {
  const mobile = useResponsive('down', 'md');

  const [openCertificateDialog, setOpenCertificateDialog] = useState(false);
  const [certificateUrl, setCertificateUrl] = useState({});

  // const handleDownloadPDF = async (item) => {
  //   setLoading(true);

  //   const contentWidth = 297; // Width of content in millimeters
  //   const contentHeight = 210;
  //   // eslint-disable-next-line new-cap
  //   const doc = new jsPDF({
  //     orientation: contentWidth > contentHeight ? 'l' : 'p',
  //   });
  //   const certificateContent = document.getElementById('certificate-content');

  //   if (certificateContent) {
  //     doc.addImage(item?.certificate_template?.background_image?.url, 'PNG', 0, 0, 297, 210); // Add background image
  //     doc.setFontSize(14);
  //     doc.setTextColor('#030303');
  //     doc.text(item?.certificate_number, 90, 21.3, { align: 'left' });
  //     doc.setFontSize(28);
  //     doc.setTextColor('#030303');
  //     doc.text(item?.student?.name, 147, 118, { align: 'center' }); // Add name
  //     doc.setFontSize(18);
  //     doc.text('in recognition of his/her participation in the', 147, 133, { align: 'center' }); // Add participation text
  //     doc.setFontSize(25);
  //     doc.setTextColor('#030303');
  //     doc.text(item?.student_exam?.exam?.title, 147, 145, { align: 'center' }); // Add test name
  //     doc.setFontSize(14);
  //     doc.setTextColor('#030303');
  //     doc.text(fDate(item?.createdAt), 68, 197.5, { align: 'left' });
  //     doc.save(`${item?.student?.name}-${item?.student_exam?.exam?.title}-certificate.pdf`);
  //   }
  //   setLoading(false);
  // };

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
      <Grid container spacing={3} mt="5px">
        {materialData?.studentCertificates?.map((item, key) => (
          <Grid key={key} item lg={4} md={6} xs={12}>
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
              <Stack direction="row" alignItems="flex-start" spacing={2}>
                <Box
                  sx={{
                    flexShrink: 0,
                    width: 60,
                    height: 60,
                    transform: 'scale(1.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    alt="file preview"
                    src="/assets/images/lms/medallions.png"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontSize={16} fontWeight={600} noWrap>
                    {item?.student_exam?.exam?.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Issued on {fDate(item?.createdAt)}
                  </Typography>
                </Box>
              </Stack>

              <Box sx={{ mt: 2, textAlign: 'right' }}>
                <Button
                  fullWidth={mobile}
                  sx={{
                    borderRadius: 100,
                    backgroundColor: colors.stem_blue,
                    color: '#fff',
                    fontWeight: 400,
                    minWidth: 110,
                    px: 1,
                    '&:hover': { backgroundColor: '#0056b3' },
                  }}
                  onClick={() => handleDownloadPDF(item)}
                  variant="contained"
                  size="small"
                  startIcon={<CloudDownloadRoundedIcon fontSize="small" />}
                >
                  Download
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      {materialData?.total > 0 && (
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
};

export default CertificateList;

CertificateList.propTypes = {
  materialData: PropType.any,
  page: PropType.any,
  setPage: PropType.any,
  total: PropType.any,
};
