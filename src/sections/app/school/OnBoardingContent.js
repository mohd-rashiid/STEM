import PropTypes from 'prop-types';
import styled from '@emotion/styled';

import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel';
import {
  Box,
  Chip,
  Card,
  Grid,
  Stack,
  Button,
  TextField,
  CardMedia,
  Typography,
  CardContent,
} from '@mui/material';

import labModel1 from '../../../assets/labModel/img1.png';
import classIcon from '../../../assets/labModel/file.png';
import session from '../../../assets/labModel/session.png';

export default function OnBoardingContent({
  activeStep,
  setSelectedLabModel,
  selectedLabModel,
  setSelectedClasses,
  selectedClasses,
  setSchoolClassDivisions,
  schoolClassDivisions,
  setSelectedSession,
  selectedSession,
  labModel,
  classes,
  schoolClasses,
  sessions,
  schoolId,
}) {
  const handleLabModel = (labModelName) => {
    setSelectedLabModel(labModelName);
  };

  const handleSession = (sessionName) => {
    setSelectedSession(sessionName);
  };

  const handleClasses = (classDetails) => {
    setSelectedClasses((prevItems) => {
      const classIndex = prevItems.findIndex(
        (selectedClass) => selectedClass?.class === classDetails?._id
      );
      if (classIndex !== -1) {
        const updatedItems = [...prevItems];
        updatedItems.splice(classIndex, 1);
        return updatedItems;
      }
      return [
        ...prevItems,
        {
          school: schoolId,
          class: classDetails?._id,
          title: classDetails?.title,
          description: classDetails?.description,
        },
      ];
    });
  };

  const handleAddDivision = (e, item) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setSchoolClassDivisions((division) => [
        ...division,
        {
          school: item?.school?._id,
          school_class: item?.class?._id,
          title: e.target.value,
          description: '',
        },
      ]);
    }
  };

  const handleDelete = (e, divName) => {
    e.preventDefault();
    setSchoolClassDivisions((division) => division?.filter((x) => x?.title !== divName));
  };

  const FilteredDivisions = (classId) => {
    const schoolDivisions = schoolClassDivisions?.filter((item) => item?.school_class === classId);
    return schoolDivisions;
  };

  const CustomTextField = styled(TextField)({
    '& .MuiOutlinedInput-root': {
      width: '300px',
      height: '40px',
      fontSize: '14px',
      fontWeight: 400,
      paddingLeft: '35px',
      '& fieldset': {
        borderRadius: '50px',
        borderStyle: 'dashed',
      },
      '&:hover fieldset': {
        borderColor: '#919EAB52',
        borderStyle: 'dashed',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#919EAB52',
        borderStyle: 'dashed',
      },
    },
  });

  return (
    <>
      {activeStep === 0 && (
        <Box ml={5} mt={5}>
          <Typography fontSize={24} fontWeight={700}>
            Choose your lab model
          </Typography>
          <Typography fontSize={14} fontWeight={400} color="gray" pt={2}>
            Test description test description hjghdrtsdesa gcfsser
          </Typography>
          <Stack direction="row" spacing={1} my={4}>
            {labModel?.labModels?.map((item, key) => (
              <Card sx={{ maxWidth: 345, marginRight: '24px' }}>
                <CardMedia component="img" height="250" image={labModel1} alt="green iguana" />
                <CardContent>
                  <Typography fontSize={15} fontWeight={600} component="div">
                    The Power of Positive Thinking: Transform Your Mindset
                  </Typography>
                  <Typography
                    fontSize={13}
                    fontWeight={400}
                    pt={2}
                    color="text.secondary"
                    width="75%"
                  >
                    31 Nov 2022 My Life, My Job, My Career: How 7 Simple Event Helped Me Succeed
                  </Typography>
                  <Box display="flex" justifyContent="end" mt={5}>
                    <Button
                      size="medium"
                      sx={{
                        color: selectedLabModel === item?._id ? 'white' : "'#212B36'",
                        borderRadius: '50px',
                        border: '1px solid grey',
                        backgroundColor: selectedLabModel === item?._id && '#007867',
                      }}
                      onClick={() => handleLabModel(item?._id)}
                    >
                      {selectedLabModel === item?._id && <CheckIcon />}
                      {selectedLabModel === item?._id ? 'Selected' : 'Select'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      )}
      {activeStep === 1 && (
        <Box ml={5} mt={5}>
          <Typography fontSize={24} fontWeight={700}>
            Choose your Session
          </Typography>
          <Typography fontSize={14} fontWeight={400} color="gray" pt={2}>
            Test description test description hjghdrtsdesa gcfsser
          </Typography>
          <Grid container spacing={1}>
            {sessions?.sessions?.map((item, key) => (
              <Grid md="4">
                <Card
                  variant="outlined"
                  key={key}
                  sx={{ minWidth: 348, marginRight: '24px', marginTop: '40px', boxShadow: 'none' }}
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
                          <Typography fontSize={32} fontWeight={600}>
                            {item?.count}
                          </Typography>
                          <Typography fontSize={16} fontWeight={400} color="#8A8A8A">
                            Sessions
                          </Typography>
                        </Stack>
                      </Box>
                      <Button
                        onClick={() => handleSession(item?._id)}
                        sx={{
                          border: selectedSession !== item?._id && '1px solid #919EAB52',
                          borderRadius: '50px',
                          px: '15px',
                          backgroundColor: selectedSession === item?._id && '#00A76F14',
                          color: selectedSession === item?._id ? '#007867' : '#212B36',
                        }}
                      >
                        {selectedSession === item?._id && (
                          <CheckIcon fontSize="small" sx={{ mr: 1 }} />
                        )}
                        {selectedSession === item?._id ? 'Selected' : 'Select'}
                      </Button>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
      {activeStep === 2 && (
        <Box ml={5} mt={5}>
          <Typography fontSize={24} fontWeight={700}>
            Choose your Classes
          </Typography>
          <Typography fontSize={14} fontWeight={400} color="gray" pt={2}>
            Test description test description hjghdrtsdesa gcfsser
          </Typography>
          <Grid container spacing={1}>
            {classes?.classs?.map((item, key) => (
              <Grid md="3">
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
                        </Stack>
                      </Box>
                      <Button
                        onClick={() => handleClasses(item)}
                        sx={{
                          border: selectedClasses?.some(
                            (selectedClass) => selectedClass?.class === item?._id
                          )
                            ? 'none'
                            : '1px solid #919EAB52',
                          borderRadius: '50px',
                          px: '15px',
                          backgroundColor:
                            selectedClasses?.some(
                              (selectedClass) => selectedClass?.class === item?._id
                            ) && '#00A76F14',
                          color: selectedClasses?.some(
                            (selectedClass) => selectedClass?.class === item?._id
                          )
                            ? '#007867'
                            : '#212B36',
                        }}
                      >
                        {selectedClasses?.some(
                          (selectedClass) => selectedClass?.class === item?._id
                        ) && <CheckIcon fontSize="small" sx={{ mr: 1 }} />}
                        {selectedClasses?.some(
                          (selectedClass) => selectedClass?.class === item?._id
                        )
                          ? 'Selected'
                          : 'Select'}
                      </Button>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
      {activeStep === 3 && (
        <Box ml={5} mt={5}>
          <Typography fontSize={24} fontWeight={700}>
            Create your divisions
          </Typography>
          <Typography fontSize={14} fontWeight={400} color="gray" pt={2}>
            Test description test description hjghdrtsdesa gcfsser
          </Typography>
          <Stack mt="40px">
            {schoolClasses?.schoolClasses?.map((item, key) => (
              <Stack key={key} direction="row" spacing={1} alignItems="center" mb="40px">
                <Chip
                  label={`Class ${item?.title}`}
                  sx={{
                    width: 'max-content',
                    height: '40px',
                    borderRadius: '50px',
                    color: 'white',
                    backgroundColor: '#007867',
                    fontSize: '14px',
                    fontWeight: 700,
                    // px: '10px',
                    // py: '19px',
                  }}
                />
                <Typography fontSize="14px" fontWeight={700} pl="12px">
                  :
                </Typography>
                {FilteredDivisions(item?.class?._id)?.map((div, index) => (
                  <Chip
                    label={div?.title}
                    className="div-chip"
                    key={index}
                    sx={{
                      width: 'max-content',
                      height: '40px',
                      borderRadius: '50px',
                      color: '#212B36',
                      backgroundColor: 'white',
                      fontSize: '14px',
                      fontWeight: 700,
                      border: '1px solid #919EAB52',
                      marginLeft: '12px',
                      '.div-delete': {
                        display: 'none',
                      },
                      '&:hover': {
                        backgroundColor: 'white',
                        '.div-delete': {
                          display: 'block',
                        },
                      },
                    }}
                    onDelete={(e) => handleDelete(e, div?.title)}
                    deleteIcon={<CancelIcon className="div-delete" />}
                  />
                ))}
                <Stack position="relative" ml="12px">
                  <AddIcon
                    sx={{ position: 'absolute', top: 4, left: 12, color: '#AAAAAA' }}
                    fontSize="large"
                  />
                  <CustomTextField
                    variant="outlined"
                    placeholder="Type Division Name and Press enter"
                    onKeyDown={(e) => handleAddDivision(e, item)}
                  />
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Box>
      )}
      {activeStep === 4 && (
        <Box ml={5} mt={5}>
          <Typography fontSize={24} fontWeight={700}>
            Review and Finish
          </Typography>
          <Typography fontSize={14} fontWeight={400} color="gray" pt={2}>
            Test description test description hjghdrtsdesa gcfsser
          </Typography>
        </Box>
      )}
    </>
  );
}

OnBoardingContent.propTypes = {
  activeStep: PropTypes.any,
  setSelectedLabModel: PropTypes.any,
  selectedLabModel: PropTypes.any,
  setSelectedClasses: PropTypes.any,
  selectedClasses: PropTypes.any,
  setSchoolClassDivisions: PropTypes.any,
  schoolClassDivisions: PropTypes.any,
  setSelectedSession: PropTypes.any,
  selectedSession: PropTypes.any,
  labModel: PropTypes.any,
  classes: PropTypes.any,
  schoolClasses: PropTypes.any,
  sessions: PropTypes.any,
  schoolId: PropTypes.any,
};
