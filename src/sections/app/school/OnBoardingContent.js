import PropTypes from 'prop-types';

import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Chip, Stack, Button, TextField, Typography } from '@mui/material';

export default function OnBoardingContent({
  activeStep,
  setSelectedLabModel,
  selectedLabModel,
  setSelectedClasses,
  selectedClasses,
  setSchoolClassDivisions,
  schoolClassDivisions,
  labModel,
  classes,
  schoolClasses,
  schoolId,
}) {
  console.log(schoolClassDivisions);
  const handleLabModel = (labModelName) => {
    setSelectedLabModel(labModelName);
  };

  const handleClasses = (classDetails) => {
    setSelectedClasses((prevItems) => {
      const classIndex = prevItems.findIndex(
        (selectedClass) => selectedClass?.class === classDetails?._id
      );
      if (classIndex !== -1) {
        // If the class is already in the array, remove it
        const updatedItems = [...prevItems];
        updatedItems.splice(classIndex, 1);
        return updatedItems;
      }
      // If the class is not in the array, add it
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
    // setSelectedClasses((prevItems) => [
    //   ...prevItems,
    //   {
    //     school: schoolId,
    //     class: classDetails?._id,
    //     title: classDetails?.title,
    //     description: classDetails?.description,
    //   },
    // ]);
  };

  const handleAddDivision = (e) => {
    e.preventDefault();
    setSchoolClassDivisions((division) => [
      ...division,
      {
        school: schoolId,
        school_class: '',
        title: '',
        description: '',
      },
    ]);
  };

  const handleRemoveDivision = (e, item) => {
    e.preventDefault();
    setSchoolClassDivisions((division) => division.filter((x) => x !== item));
  };

  return (
    <>
      {activeStep === 0 && (
        <Stack direction="row" spacing={1} mx={2} my={4}>
          {labModel?.labModels?.map((item, key) => (
            <Chip
              key={key}
              label={item?.title}
              color="secondary"
              variant={selectedLabModel === item?._id ? '' : 'outlined'}
              component="button"
              onClick={() => handleLabModel(item?._id)}
            />
          ))}
        </Stack>
      )}
      {activeStep === 1 && (
        <Stack direction="row" spacing={1} mx={2} my={4}>
          {classes?.classs?.map((item, key) => (
            <Chip
              key={key}
              label={item?.title}
              color="info"
              variant={
                selectedClasses?.some((selectedClass) => selectedClass?.class === item?._id)
                  ? ''
                  : 'outlined'
              }
              component="button"
              onClick={() => handleClasses(item)}
            />
          ))}
        </Stack>
      )}
      {activeStep === 2 && (
        <Stack direction="row" spacing={1} mx={2} my={4}>
          {schoolClasses?.schoolClasses?.map((item, key) => (
            <Stack>
              <Chip
                key={key}
                label={item?.title}
                color="info"
                variant={
                  selectedClasses?.some((selectedClass) => selectedClass?.class === item?._id)
                    ? ''
                    : 'outlined'
                }
                component="button"
                onClick={(e) =>
                  setSchoolClassDivisions((prevItems) => [
                    ...prevItems,
                    {
                      school: schoolId,
                      school_class: item?._id,
                      title: '',
                      description: '',
                    },
                  ])
                }
              />
              <Box display="flex" alignItems="center">
                <Typography variant="caption">Add Division</Typography>
                <Button onClick={(e) => handleAddDivision(e)}>
                  <AddIcon fontSize="small" />
                </Button>
              </Box>
              {schoolClassDivisions?.map((division, index) => (
                <Box key={index}>
                  <Button onClick={(e) => handleRemoveDivision(e, division)}>
                    <DeleteIcon color="error" />
                  </Button>
                  <TextField
                    id="demo-helper-text-misaligned-no-helper"
                    label="Title"
                    value={division?.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setSchoolClassDivisions((d) =>
                        d?.map((x) => (x === division ? { ...x, title } : x))
                      );
                    }}
                  />
                  <TextField
                    id="demo-helper-text-misaligned-no-helper"
                    label="Description"
                    value={division?.description}
                    onChange={(e) => {
                      const description = e.target.value;
                      setSchoolClassDivisions((d) =>
                        d?.map((x) => (x === division ? { ...x, description } : x))
                      );
                    }}
                  />
                </Box>
              ))}
            </Stack>
          ))}
        </Stack>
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
  labModel: PropTypes.any,
  classes: PropTypes.any,
  schoolClasses: PropTypes.any,
  schoolId: PropTypes.any,
};
