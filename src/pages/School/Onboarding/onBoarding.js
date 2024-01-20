import * as React from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import { styled } from '@mui/styles';
import Step from '@mui/material/Step';
import Button from '@mui/material/Button';
import { StepLabel } from '@mui/material';
import Stepper from '@mui/material/Stepper';
import { Check } from '@mui/icons-material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';

import { getAllSessions } from 'src/server/api/session';
import { getAllLabModel } from 'src/server/api/labModel';
import { updateSchoolDetails } from 'src/server/api/school';
import { getClasses, createClass } from 'src/server/api/Class';
import { getAllSchoolClass } from 'src/server/api/schoolClass';
import { getSchoolUserProfile } from 'src/server/api/schoolUser';
import { createSchoolDivision } from 'src/server/api/schoolDivision';

import OnBoardingContent from 'src/sections/app/school/OnBoardingContent';

const steps = ['Lab Model ', 'Session', 'Classes', 'Division', 'Finish'];

export default function OnBoarding() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { labModel, schoolUserProfile, classes, schoolClassList, sessions } = useSelector(
    (state) => ({
      labModel: state.labModel.labModel,
      schoolUserProfile: state.schoolUser.schoolUserProfile,
      classes: state.class.classes,
      schoolClassList: state.schoolClass.schoolClass,
      sessions: state.session.sessions,
    })
  );

  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [selectedSession, setSelectedSession] = useState('');
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [schoolClassDivisions, setSchoolClassDivisions] = useState([]);
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const totalSteps = () => steps.length;

  const completedSteps = () => Object.keys(completed).length;

  const isLastStep = () => activeStep === totalSteps() - 1;

  const allStepsCompleted = () => completedSteps() === totalSteps();

  const QontoConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
      top: 10,
      left: 'calc(-50% + 16px)',
      right: 'calc(50% + 16px)',
    },
    [`&.${stepConnectorClasses.active}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: '#00A76F',
      },
    },
    [`&.${stepConnectorClasses.completed}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: '#00A76F',
      },
    },
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
      borderTopWidth: 3,
      borderRadius: 1,
    },
  }));

  const QontoStepIconRoot = styled('div')(({ theme, ownerState }) => ({
    color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
    display: 'flex',
    height: 22,
    alignItems: 'center',
    ...(ownerState.active && {
      color: '#00A76F',
    }),
    '& .QontoStepIcon-completedIcon': {
      color: '#00A76F',
      zIndex: 1,
      fontSize: 18,
    },
    '& .QontoStepIcon-circle': {
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: '#00A76F',
    },
  }));

  // eslint-disable-next-line react/no-unstable-nested-components
  const QontoStepIcon = (props) => {
    // eslint-disable-next-line no-shadow
    const { active, completed, className } = props;

    return (
      <QontoStepIconRoot ownerState={{ active }} className={className}>
        {completed ? (
          <Check className="QontoStepIcon-completedIcon" />
        ) : (
          <div className="QontoStepIcon-circle" />
        )}
      </QontoStepIconRoot>
    );
  };

  QontoStepIcon.propTypes = {
    active: PropTypes.bool,
    className: PropTypes.string,
    completed: PropTypes.bool,
  };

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
    if (activeStep === 2 && selectedClasses?.length > 0) {
      const schoolCrud = {
        state: {
          school_classes: selectedClasses,
        },
        dispatch,
      };
      dispatch(createClass(schoolCrud));
    }
    if (activeStep === 3 && schoolClassDivisions?.length > 0) {
      const schoolCrud = {
        state: {
          school_divisions: schoolClassDivisions,
        },
        dispatch,
      };
      dispatch(createSchoolDivision(schoolCrud));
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

  // const handleReset = () => {
  //   setActiveStep(0);
  //   setCompleted({});
  //   setSelectedLabModel('');
  // };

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
      dispatch,
    };
    if (activeStep === 1) {
      dispatch(getAllSessions(credentials));
    }
  }, [activeStep, dispatch]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 20,
      labModel: selectedLabModel,
      session: selectedSession,
      dispatch,
    };
    if (activeStep === 2) {
      dispatch(getClasses(credentials));
    }
  }, [activeStep, dispatch, selectedLabModel, selectedSession]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      dispatch,
      limit: 10,
    };
    if (activeStep === 3) {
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

  const CustomNextButton = styled(Button)((props) => ({
    // eslint-disable-next-line react/prop-types
    backgroundColor: props.disabled ? '#9C9C9C' : '#007867',
    color: 'white',
    borderRadius: '50px',
    paddingLeft: '20px',
    '&:hover': {
      background: '#00A76F',
      color: 'white',
    },
  }));

  return (
    <div>
      <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
        <Box sx={{ width: '100%' }} mt={5}>
          <Stepper alternativeLabel activeStep={activeStep} connector={<QontoConnector />}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel StepIconComponent={QontoStepIcon}>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          <div>
            <OnBoardingContent
              activeStep={activeStep}
              setSelectedLabModel={setSelectedLabModel}
              selectedLabModel={selectedLabModel}
              setSelectedClasses={setSelectedClasses}
              selectedClasses={selectedClasses}
              setSchoolClassDivisions={setSchoolClassDivisions}
              schoolClassDivisions={schoolClassDivisions}
              setSelectedSession={setSelectedSession}
              selectedSession={selectedSession}
              labModel={labModel}
              classes={classes}
              schoolClasses={schoolClassList}
              sessions={sessions}
              schoolId={schoolUserProfile?.school}
            />
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              {activeStep !== 0 && (
                <Button color="inherit" onClick={handleBack} sx={{ mr: 1 }}>
                  <KeyboardArrowLeftIcon fontSize="medium" />
                  Previous
                </Button>
              )}
              <Box sx={{ flex: '1 1 auto' }} />
              {activeStep !== 4 && (
                <CustomNextButton
                  className="next-button"
                  onClick={handleNext}
                  disabled={
                    (activeStep === 0 && !selectedLabModel) ||
                    (activeStep === 1 && !selectedSession) ||
                    (activeStep === 2 && selectedClasses?.length <= 0) ||
                    (activeStep === 3 && schoolClassDivisions?.length <= 0) ||
                    activeStep === 4
                  }
                >
                  Next
                  <ChevronRightIcon />
                </CustomNextButton>
              )}
              {activeStep === 4 && (
                <CustomNextButton type="submit" sx={{ mr: 1 }}>
                  Finish Setup
                </CustomNextButton>
              )}
            </Box>
          </div>
        </Box>
      </form>
    </div>
  );
}
