import * as React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Step from '@mui/material/Step';
import Button from '@mui/material/Button';
import Stepper from '@mui/material/Stepper';
import StepButton from '@mui/material/StepButton';
import Typography from '@mui/material/Typography';

import { getAllLabModel } from 'src/server/api/labModel';
import { updateSchoolDetails } from 'src/server/api/school';
import { getClasses, createClass } from 'src/server/api/Class';
import { getAllSchoolClass } from 'src/server/api/schoolClass';
// import { createSchoolClass } from 'src/server/api/schoolClass';
import { getSchoolUserProfile } from 'src/server/api/schoolUser';

import OnBoardingContent from 'src/sections/app/school/OnBoardingContent';

const steps = ['Lab Model ', 'Class', 'Division', 'Confirm'];

export default function OnBoarding() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { labModel, schoolUserProfile, classes, schoolClassList } = useSelector((state) => ({
    labModel: state.labModel.labModel,
    schoolUserProfile: state.schoolUser.schoolUserProfile,
    classes: state.class.classes,
    schoolClassList: state.schoolClass.schoolClass,
  }));

  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [schoolClassDivisions, setSchoolClassDivisions] = useState([]);
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const totalSteps = () => steps.length;

  const completedSteps = () => Object.keys(completed).length;

  const isLastStep = () => activeStep === totalSteps() - 1;

  const allStepsCompleted = () => completedSteps() === totalSteps();

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
    const newCompleted = completed;
    newCompleted[activeStep] = true;
    setCompleted(newCompleted);
    if (activeStep === 0 && selectedLabModel) {
      const schoolCrud = {
        state: {
          lab_model: selectedLabModel,
        },
        schoolId: schoolUserProfile?.school,
        dispatch,
        navigate,
      };
      dispatch(updateSchoolDetails(schoolCrud));
    }
    if (activeStep === 1 && selectedClasses?.length > 0) {
      const schoolCrud = {
        state: {
          school_classes: selectedClasses,
        },
        dispatch,
      };
      dispatch(createClass(schoolCrud));
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setCompleted({});
  };

  // const handleStep = (step) => () => {
  //   if (activeStep === 0 && selectedLabModel) {
  //     setActiveStep(step);
  //   }
  // };

  // const handleComplete = () => {
  //   const newCompleted = completed;
  //   newCompleted[activeStep] = true;
  //   setCompleted(newCompleted);
  //   handleNext();
  // };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
    setSelectedLabModel('');
  };

  useEffect(() => {
    dispatch(getSchoolUserProfile({ dispatch }));
  }, [dispatch]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      school: '',
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      labModel: selectedLabModel,
      dispatch,
    };
    if (activeStep === 1) {
      dispatch(getClasses(credentials));
    }
  }, [activeStep, dispatch, selectedLabModel]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      dispatch,
      limit: 10,
    };
    if (activeStep === 2) {
      dispatch(getAllSchoolClass(credentials));
    }
  }, [activeStep, dispatch]);

  const { handleSubmit } = useForm({
    defaultValues: {},
  });

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    // const credentials = {
    //   state: {
    //     ...formData,
    //     selectedLabModel,
    //   },
    //   dispatch,
    // };
    // if (selectedLabModel) {
    //   const schoolCrud = {
    //     state: {
    //       lab_model: selectedLabModel,
    //     },
    //     schoolId: schoolUserProfile?.school,
    //     dispatch,
    //     navigate,
    //   };
    //   dispatch(updateSchoolDetails(schoolCrud));
    // }
    // if (selectedClasses?.length > 0) {
    //   dispatch(createClass({ state: selectedClasses, dispatch }));
    // }

    // console.log(credentials.state);
    // dispatch(createPartner(credentials));
  };

  return (
    <div>
      <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
        <Box sx={{ width: '100%' }} mt={5}>
          <Stepper nonLinear activeStep={activeStep}>
            {steps.map((label, index) => (
              <Step key={label} completed={completed[index]}>
                <StepButton color="inherit">{label}</StepButton>
              </Step>
            ))}
          </Stepper>
          <div>
            {allStepsCompleted() ? (
              <>
                <Typography sx={{ mt: 2, mb: 1 }}>
                  All steps completed - you&apos;re finished
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                  <Box sx={{ flex: '1 1 auto' }} />
                  <Button onClick={handleReset}>Reset</Button>
                </Box>
              </>
            ) : (
              <>
                <OnBoardingContent
                  activeStep={activeStep}
                  setSelectedLabModel={setSelectedLabModel}
                  selectedLabModel={selectedLabModel}
                  setSelectedClasses={setSelectedClasses}
                  selectedClasses={selectedClasses}
                  setSchoolClassDivisions={setSchoolClassDivisions}
                  schoolClassDivisions={schoolClassDivisions}
                  labModel={labModel}
                  classes={classes}
                  schoolClasses={schoolClassList}
                  schoolId={schoolUserProfile?.school}
                />
                {/* <Typography sx={{ mt: 2, mb: 1, py: 1 }}>Step {activeStep + 1}</Typography> */}
                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                  <Button
                    color="inherit"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ mr: 1 }}
                  >
                    Back
                  </Button>
                  <Box sx={{ flex: '1 1 auto' }} />
                  <Button
                    // type="submit"
                    onClick={handleNext}
                    sx={{ mr: 1 }}
                    disabled={
                      (activeStep === 0 && !selectedLabModel) ||
                      (activeStep === 1 && selectedClasses?.length <= 0) ||
                      activeStep === 3
                    }
                  >
                    Next
                  </Button>
                  {activeStep === 3 && (
                    <Button type="submit" sx={{ mr: 1 }}>
                      Finish
                    </Button>
                  )}
                  {/* {activeStep !== steps.length &&
                    (completed[activeStep] ? (
                      <Typography variant="caption" sx={{ display: 'inline-block' }}>
                        Step {activeStep + 1} already completed
                      </Typography>
                    ) : (
                      <>
                        {activeStep === 2 && (
                          <Button onClick={handleComplete}>
                            {completedSteps() === totalSteps() - 1 ? 'Finish' : 'Complete Step'}
                          </Button>
                        )}
                      </>
                    ))} */}
                </Box>
              </>
            )}
          </div>
        </Box>
      </form>
    </div>
  );
}
