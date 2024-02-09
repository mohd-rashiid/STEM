import React from 'react';
import PropType from 'prop-types';
import { Link } from 'react-router-dom';

import { Box, Card, Grid, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useResponsive } from 'src/hooks/use-responsive';

import { colors } from 'src/theme/colors';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';

const ExamList = ({ materialData }) => {
  const mobile = useResponsive('down', 'md');
  return (
    <Grid container spacing={1} mt="5px">
      {materialData?.map((item, key) => (
        <Grid key={key} md="4">
          <Link
            key={key}
            to={paths?.dashboard?.lab_single(item?._id)}
            style={{ textDecoration: 'none' }}
          >
            <Card
              sx={{
                mr: mobile ? 0 : '24px',
                mb: '24px',
                boxShadow: 'none',
                border: '1px solid #F0F0F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              {item?.isCompleted && (
                <Box
                  sx={{
                    p: 0,
                    top: 0,
                    left: 0,
                    width: 1,
                    height: 1,
                    zIndex: 10,
                    position: 'absolute',
                  }}
                >
                  <Image
                    alt="file preview"
                    src="/assets/images/lms/exam.png"
                    sx={{
                      width: 1,
                      height: 1,
                      borderRadius: 1,
                    }}
                  />
                </Box>
              )}
              <Box p={2}>
                <Typography fontSize={16} mb={1} fontWeight={600}>
                  {item?.title}
                </Typography>
                <TextMaxLine line={3} variant="body2" sx={{ color: 'text.secondary' }}>
                  {item?.description}
                </TextMaxLine>
              </Box>
              <Button
                sx={{
                  borderRadius: 100,
                  backgroundColor: colors.stem_blue,
                  color: '#fff',
                  fontWeight: 400,
                  minWidth: 100,
                  px: 1,
                  mr: 2,
                }}
                color="info"
                variant="contained"
                size="small"
              >
                Attend Exam
              </Button>
            </Card>
          </Link>
        </Grid>
      ))}
    </Grid>
  );
};

export default ExamList;

ExamList.propTypes = {
  materialData: PropType.any,
};
