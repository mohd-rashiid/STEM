import PropTypes from 'prop-types';

import { Chip, Stack } from '@mui/material';

export default function OnBoardingContent({
  activeStep,
  setSelectedLabModel,
  selectedLabModel,
  setSelectedClasses,
  selectedClasses,
  labModel,
  classes,
  schoolId,
}) {
  const handleLabModel = (labModelName) => {
    setSelectedLabModel(labModelName);
  };

  const handleClasses = (classDetails) => {
    setSelectedClasses((prevItems) => [
      ...prevItems,
      {
        school: schoolId,
        class: classDetails?._id,
        title: classDetails?.title,
        description: classDetails?.description,
      },
    ]);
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
    </>
  );
}

OnBoardingContent.propTypes = {
  activeStep: PropTypes.any,
  setSelectedLabModel: PropTypes.any,
  selectedLabModel: PropTypes.any,
  setSelectedClasses: PropTypes.any,
  selectedClasses: PropTypes.any,
  labModel: PropTypes.any,
  classes: PropTypes.any,
  schoolId: PropTypes.any,
};
