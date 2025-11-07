/* eslint-disable no-unsafe-optional-chaining */
import moment from 'moment';
import { m } from 'framer-motion';
import PropType from 'prop-types';
// import { Link } from 'react-router-dom';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

// import HomeIcon from '@mui/icons-material/Home';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DescriptionIcon from '@mui/icons-material/Description';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import Pagination from '@mui/material/Pagination';
import {
  Box,
  Tab,
  Grid,
  Tabs,
  Stack,
  Button,
  CardMedia,
  Typography,
  // IconButton,
  LinearProgress,
} from '@mui/material';

// import { paths } from 'src/routes/routes/paths';
import { useSettingsContext } from 'src/components/settings';

import BookImage from 'src/assets/other/book_open.png';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  // getAcademyCourseContents,
  getallContentsWithsubcontentsSchool,
  getSchoolCourseContentDetails,
} from 'src/server/api/content';
// import { getSchoolCourses } from 'src/server/api/school';

import DashboardLoading from 'src/components/loading/DashboardLoading';

// import { getSchoolCourses } from 'src/server/api/school';

import { getSchoolCourseDetails } from 'src/server/api/schoolCourse';
import { clearSchoolContents } from 'src/server/store/content';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';
import TabContent from '../SessionView/TabContentSchool';
import CourseContentsCard from './SchoolContentCard';

export default function SchoolContentView({ minimal }) {
  const settings = useSettingsContext();

  const dispatch = useDispatch();
  const params = useParams();
  // const navigate = useNavigate();
  const { isMobile } = useDevice();

  const {
    schoolcontentDetails,
    loading,
    // academyContents,
    schoolContentsAll,
    // schoolCourses,
    studentLoading,
    courseData,
    schoolUserProfile,
  } = useSelector((state) => ({
    schoolcontentDetails: state.content.schoolcontentDetails,
    academyContents: state.content.academyContents,
    schoolContentsAll: state.content.schoolContentsAll,
    loading: state.content.loading,
    schoolCourses: state.school.schoolCourses,
    studentLoading: state.student.loading,
    courseData: state.schoolCourse.schoolCourseDetails,
    schoolUserProfile: state.schoolUser.schoolUserProfile?.school,
  }));

  // console.log('schoolUserProfile',schoolUserProfile);

  const courseDetails = schoolcontentDetails?.content?.course;
  // const courseTitle = academycontentDetails?.content?.course?.title.replace(/\s+/g, '-');
  // const [pageContent, setPageContent] = useState(1);
  // const totalContent = academyContentsAll?.total;
  // const totalClassCount = Math.ceil(totalContent / 10);
  const [activeTab, setActiveTab] = useState('video');
  const [sortedContents, setSortedContents] = useState([]);
  const [currentContentIndex, setCurrentContentIndex] = useState(-1);
  const [contentId, setContentId] = useState(null);
  const [currentSubContentIndex, setCurrentSubContentIndex] = useState(-1);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Remove the separate useEffect for localStorage and combine it
  useEffect(() => {
    settings.onUpdate('themeLayout', 'mini');

    // Get ID from localStorage first
    const storedID = localStorage.getItem('schoolcourseId');
    if (!storedID) {
      console.error('No schoolCourseId found ');
      // Handle error case (maybe redirect or show error)
      return;
    }
    const credentials = {
      schoolCourseId: storedID, // Use the ID we just got
      dispatch,
    };
    dispatch(getSchoolCourseDetails(credentials));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  const isSubscribed =
    schoolUserProfile?.current_subscription?.payment_status === 'paid' &&
    moment().isBefore(moment(schoolUserProfile?.current_subscription?.end_date));

  const findFirstAccessibleContent = useCallback(() => {
    if (!schoolContentsAll?.contents) return null;

    for (let i = 0; i < schoolContentsAll.contents.length; i += 1) {
      const content = schoolContentsAll.contents[i];

      // Check main content first
      if (content.mainContent && (content.mainContent.is_free || isSubscribed)) {
        return content.mainContent._id;
      }

      // Then check subcontents
      for (let j = 0; j < content.subContents.length; j += 1) {
        if (content.subContents[j].is_free || isSubscribed) {
          return content.subContents[j]._id;
        }
      }
    }

    return null; // No accessible content found
  }, [schoolContentsAll, isSubscribed]);

  // Set initial contentId to the first content's ID
  useEffect(() => {
    if (schoolContentsAll?.contents?.length > 0 && !contentId) {
      const accessibleContent = findFirstAccessibleContent();
      if (accessibleContent) {
        setContentId(accessibleContent.id);
        setCurrentContentIndex(accessibleContent.contentIndex);
        setCurrentSubContentIndex(accessibleContent.subIndex);
      }
    }
  }, [schoolContentsAll, contentId, findFirstAccessibleContent, page]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const checkIfMaincontentVideo = useCallback(() => {
    if (!contentId) return false;

    return schoolContentsAll?.contents?.some(
      (content) =>
        content.mainContent?._id === contentId &&
        content.subContents.length > 0 &&
        (content.mainContent.is_free || isSubscribed)
    );
  }, [contentId, schoolContentsAll, isSubscribed]);

  const hasSubContents = checkIfMaincontentVideo();

  console.log(activeTab);

  useEffect(() => {
    const hasAcademyPlatform = (platforms) =>
      Array.isArray(platforms) && platforms.some((p) => p.type === 'ACADEMY');

    if (hasSubContents) {
      // handle sub-contents separately if needed
      return;
    }

    const materials = schoolcontentDetails?.content?.content_materials;

    if (materials?.video?.video_id && hasAcademyPlatform(materials?.video?.platforms)) {
      setActiveTab('video');
    } else if (
      materials?.trainer_ppt?.document_url?.url &&
      hasAcademyPlatform(materials?.trainer_ppt?.platforms)
    ) {
      setActiveTab('trainerPPT');
    } else if (
      materials?.activity_sheet?.document_url?.url &&
      hasAcademyPlatform(materials?.activity_sheet?.platforms)
    ) {
      setActiveTab('activity_sheet');
    } else if (
      materials?.student_material?.document_url?.url &&
      hasAcademyPlatform(materials?.student_material?.platforms)
    ) {
      setActiveTab('student_material');
    } else if (
      materials?.trainer_material?.document_url?.url &&
      hasAcademyPlatform(materials?.trainer_material?.platforms)
    ) {
      setActiveTab('trainer_material');
    }
  }, [contentId, hasSubContents, schoolcontentDetails]);

  useEffect(() => {
    if (schoolContentsAll?.contents?.length > 0 && !contentId) {
      const accessibleContentId = findFirstAccessibleContent();
      if (accessibleContentId) {
        setContentId(accessibleContentId);

        // Find and set the indexes for the new content
        let foundContentIndex = -1;
        let foundSubIndex = -1;

        schoolContentsAll.contents.forEach((content, index) => {
          if (content.mainContent._id === accessibleContentId) {
            foundContentIndex = index;
            foundSubIndex = -1;
          } else {
            content.subContents.forEach((sub, subIndex) => {
              if (sub._id === accessibleContentId) {
                foundContentIndex = index;
                foundSubIndex = subIndex;
              }
            });
          }
        });

        if (foundContentIndex !== -1) {
          setCurrentContentIndex(foundContentIndex);
          setCurrentSubContentIndex(foundSubIndex);
        }
      }
    }
  }, [schoolContentsAll, contentId, findFirstAccessibleContent, page]);
  // Fetch student courses and content data
  // useEffect(() => {
  //   const filterData = { course: params?.id };
  //   const credentials = { search: '', page: '', limit: '', state: { filterData } };
  //   dispatch(getSchoolCourses(credentials));
  // }, [dispatch, params?.id]);

  // useEffect(() => {
  //   if (params?.id) {
  //     dispatch(
  //       getAcademyCourseContents({
  //         page: pageContent,
  //         search: '',
  //         limit: 10,
  //         courseId: params?.id,
  //         dispatch,
  //       })
  //     );
  //   }
  // }, [dispatch, params?.id, pageContent]);

  useEffect(() => () => dispatch(clearSchoolContents()), [dispatch]);

  useEffect(() => {
    if (contentId) {
      dispatch(getSchoolCourseContentDetails({ contentId, dispatch }));
    }
  }, [dispatch, contentId]);

  useEffect(() => {
    if (params?.id) {
      dispatch(
        getallContentsWithsubcontentsSchool({
          courseId: params?.id,
          dispatch,
          page,
          limit: 30,
        })
      );
    }
  }, [params?.id, dispatch, page]);

  useEffect(() => {
    if (schoolContentsAll?.contents) {
      setSortedContents(schoolContentsAll?.contents || []);
      setTotalPages(Math.ceil(schoolContentsAll?.total / 30));
    }
  }, [schoolContentsAll]);

  const handleSetPage = (event, newPage) => {
    setPage(newPage);
    // Reset content selection when page changes
    setContentId(null);
    setCurrentContentIndex(-1);
    setCurrentSubContentIndex(-1);
  };
  // console.log('isSubscribed', isSubscribed);

  // Handle next content navigation
  const handleNext = () => {
    if (isSubscribed) {
      // If subscribed, go to next content/subcontent in order, no skipping
      const currentContent = sortedContents[currentContentIndex];
      const subContents = currentContent?.subContents || [];
      if (currentSubContentIndex === -1) {
        if (subContents.length > 0) {
          setCurrentSubContentIndex(0);
          setContentId(subContents[0]._id);
        } else if (currentContentIndex < sortedContents.length - 1) {
          const nextContent = sortedContents[currentContentIndex + 1];
          setContentId(nextContent.mainContent._id);
          setCurrentContentIndex((prev) => prev + 1);
        }
      } else if (currentSubContentIndex < subContents.length - 1) {
        const nextSubIndex = currentSubContentIndex + 1;
        setCurrentSubContentIndex(nextSubIndex);
        setContentId(subContents[nextSubIndex]._id);
      } else if (currentContentIndex < sortedContents.length - 1) {
        const nextContent = sortedContents[currentContentIndex + 1];
        setContentId(nextContent.mainContent._id);
        setCurrentContentIndex((prev) => prev + 1);
        setCurrentSubContentIndex(-1);
      }
      return;
    }
    // Not subscribed: skip locked content
    let nextContentIndex = currentContentIndex;
    let nextSubIndex = currentSubContentIndex;
    let found = false;
    if (currentSubContentIndex !== -1) {
      const currentContent = sortedContents[currentContentIndex];
      for (let i = currentSubContentIndex + 1; i < currentContent.subContents.length; i += 1) {
        if (currentContent.subContents[i].is_free) {
          nextSubIndex = i;
          found = true;
          break;
        }
      }
    }
    if (!found) {
      for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
        const content = sortedContents[i];
        if (content.mainContent.is_free) {
          nextContentIndex = i;
          nextSubIndex = -1;
          found = true;
          break;
        }
        for (let j = 0; j < content.subContents.length; j += 1) {
          if (content.subContents[j].is_free) {
            nextContentIndex = i;
            nextSubIndex = j;
            found = true;
            break;
          }
        }
        if (found) break;
      }
    }
    if (found) {
      const nextContent = sortedContents[nextContentIndex];
      const newContentId =
        nextSubIndex === -1
          ? nextContent.mainContent._id
          : nextContent.subContents[nextSubIndex]._id;
      setContentId(newContentId);
      setCurrentContentIndex(nextContentIndex);
      setCurrentSubContentIndex(nextSubIndex);
    }
  };

  // Handle previous content navigation
  const handlePrevious = () => {
    if (isSubscribed) {
      // If subscribed, go to previous content/subcontent in order, no skipping
      const currentContent = sortedContents[currentContentIndex];
      const subContents = currentContent?.subContents || [];
      if (currentSubContentIndex > 0) {
        const prevSubIndex = currentSubContentIndex - 1;
        setCurrentSubContentIndex(prevSubIndex);
        setContentId(subContents[prevSubIndex]._id);
      } else if (currentSubContentIndex === 0) {
        setCurrentSubContentIndex(-1);
        setContentId(currentContent.mainContent._id);
      } else if (currentContentIndex > 0) {
        const prevContent = sortedContents[currentContentIndex - 1];
        const prevSubs = prevContent.subContents || [];
        if (prevSubs.length > 0) {
          setCurrentContentIndex((prev) => prev - 1);
          setCurrentSubContentIndex(prevSubs.length - 1);
          setContentId(prevSubs[prevSubs.length - 1]._id);
        } else {
          setContentId(prevContent.mainContent._id);
          setCurrentContentIndex((prev) => prev - 1);
        }
      }
      return;
    }
    // Not subscribed: skip locked content
    let prevContentIndex = currentContentIndex;
    let prevSubIndex = currentSubContentIndex;
    let found = false;
    if (currentSubContentIndex !== -1) {
      const currentContent = sortedContents[currentContentIndex];
      for (let i = currentSubContentIndex - 1; i >= 0; i -= 1) {
        if (currentContent.subContents[i].is_free) {
          prevSubIndex = i;
          found = true;
          break;
        }
      }
    }
    if (!found) {
      for (let i = currentContentIndex - 1; i >= 0; i -= 1) {
        const content = sortedContents[i];
        for (let j = content.subContents.length - 1; j >= 0; j -= 1) {
          if (content.subContents[j].is_free) {
            prevContentIndex = i;
            prevSubIndex = j;
            found = true;
            break;
          }
        }
        if (!found && content.mainContent.is_free) {
          prevContentIndex = i;
          prevSubIndex = -1;
          found = true;
          break;
        }
        if (found) break;
      }
    }
    if (found) {
      const prevContent = sortedContents[prevContentIndex];
      const newContentId =
        prevSubIndex === -1
          ? prevContent.mainContent._id
          : prevContent.subContents[prevSubIndex]._id;
      setContentId(newContentId);
      setCurrentContentIndex(prevContentIndex);
      setCurrentSubContentIndex(prevSubIndex);
    }
  };

  // Get title for next accessible content
  const getNextContentTitle = () => {
    if (isSubscribed) {
      const currentContent = sortedContents[currentContentIndex];
      if (!currentContent) return '';
      const subContents = currentContent.subContents || [];
      if (currentSubContentIndex === -1) {
        return subContents[0]?.title || sortedContents[currentContentIndex + 1]?.mainContent?.title;
      }
      if (currentSubContentIndex < subContents.length - 1) {
        return subContents[currentSubContentIndex + 1]?.title;
      }
      return sortedContents[currentContentIndex + 1]?.mainContent?.title;
    }
    // Not subscribed: skip locked content
    const currentContent = sortedContents[currentContentIndex];
    if (!currentContent) return '';
    const subContents = currentContent.subContents || [];
    if (currentSubContentIndex === -1) {
      for (let i = 0; i < subContents.length; i += 1) {
        if (subContents[i].is_free) {
          return subContents[i].title;
        }
      }
      for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
        const nextContent = sortedContents[i];
        if (nextContent.mainContent.is_free) {
          return nextContent.mainContent.title;
        }
        for (let j = 0; j < nextContent.subContents.length; j += 1) {
          if (nextContent.subContents[j].is_free) {
            return nextContent.subContents[j].title;
          }
        }
      }
    } else {
      for (let i = currentSubContentIndex + 1; i < subContents.length; i += 1) {
        if (subContents[i].is_free) {
          return subContents[i].title;
        }
      }
      for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
        const nextContent = sortedContents[i];
        if (nextContent.mainContent.is_free) {
          return nextContent.mainContent.title;
        }
        for (let j = 0; j < nextContent.subContents.length; j += 1) {
          if (nextContent.subContents[j].is_free) {
            return nextContent.subContents[j].title;
          }
        }
      }
    }
    return '';
  };

  // Get title for previous accessible content
  const getPreviousContentTitle = () => {
    if (isSubscribed) {
      const currentContent = sortedContents[currentContentIndex];
      if (!currentContent) return '';
      const subContents = currentContent.subContents || [];
      if (currentSubContentIndex > 0) {
        return subContents[currentSubContentIndex - 1]?.title;
      }
      if (currentSubContentIndex === 0) {
        return currentContent.mainContent.title;
      }
      const prevContent = sortedContents[currentContentIndex - 1];
      const prevSubs = prevContent?.subContents || [];
      return prevSubs[prevSubs.length - 1]?.title || prevContent?.mainContent?.title;
    }
    // Not subscribed: skip locked content
    const currentContent = sortedContents[currentContentIndex];
    if (!currentContent) return '';
    const subContents = currentContent.subContents || [];
    if (currentSubContentIndex > 0) {
      for (let i = currentSubContentIndex - 1; i >= 0; i -= 1) {
        if (subContents[i].is_free) {
          return subContents[i].title;
        }
      }
      if (currentContent.mainContent.is_free) {
        return currentContent.mainContent.title;
      }
    } else if (currentSubContentIndex === 0) {
      if (currentContent.mainContent.is_free) {
        return currentContent.mainContent.title;
      }
    }
    for (let i = currentContentIndex - 1; i >= 0; i -= 1) {
      const prevContent = sortedContents[i];
      for (let j = prevContent.subContents.length - 1; j >= 0; j -= 1) {
        if (prevContent.subContents[j].is_free) {
          return prevContent.subContents[j].title;
        }
      }
      if (prevContent.mainContent.is_free) {
        return prevContent.mainContent.title;
      }
    }
    return '';
  };

  // Update navigation disabling logic
  const isNextDisabled = () => {
    if (isSubscribed) {
      // Only disable if at very end
      if (sortedContents.length === 0) return true;
      const currentContent = sortedContents[currentContentIndex];
      if (!currentContent) return true;
      const subContents = currentContent.subContents || [];
      if (currentSubContentIndex === -1 && subContents.length > 0) return false;
      if (currentSubContentIndex < subContents.length - 1) return false;
      if (currentContentIndex < sortedContents.length - 1) return false;
      return true;
    }
    // Not subscribed: skip locked content
    let found = false;
    const currentContent = sortedContents[currentContentIndex];
    if (!currentContent) return true;
    const subContents = currentContent.subContents || [];
    if (currentSubContentIndex === -1) {
      for (let i = 0; i < subContents.length; i += 1) {
        if (subContents[i].is_free) {
          found = true;
          break;
        }
      }
      if (!found) {
        for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
          const nextContent = sortedContents[i];
          if (nextContent.mainContent.is_free) {
            found = true;
            break;
          }
          for (let j = 0; j < nextContent.subContents.length; j += 1) {
            if (nextContent.subContents[j].is_free) {
              found = true;
              break;
            }
          }
          if (found) break;
        }
      }
    } else {
      for (let i = currentSubContentIndex + 1; i < subContents.length; i += 1) {
        if (subContents[i].is_free) {
          found = true;
          break;
        }
      }
      if (!found) {
        for (let i = currentContentIndex + 1; i < sortedContents.length; i += 1) {
          const nextContent = sortedContents[i];
          if (nextContent.mainContent.is_free) {
            found = true;
            break;
          }
          for (let j = 0; j < nextContent.subContents.length; j += 1) {
            if (nextContent.subContents[j].is_free) {
              found = true;
              break;
            }
          }
          if (found) break;
        }
      }
    }
    return !found;
  };

  const isPreviousDisabled = () => {
    if (isSubscribed) {
      // Only disable if at very start
      if (sortedContents.length === 0) return true;
      if (
        currentContentIndex === 0 &&
        (currentSubContentIndex === -1 || currentSubContentIndex === 0)
      )
        return true;
      return false;
    }
    let found = false;
    const currentContent = sortedContents[currentContentIndex];
    if (!currentContent) return true;
    const subContents = currentContent.subContents || [];
    if (currentSubContentIndex > 0) {
      for (let i = currentSubContentIndex - 1; i >= 0; i -= 1) {
        if (subContents[i].is_free) {
          found = true;
          break;
        }
      }
      if (!found && currentContent.mainContent.is_free) {
        found = true;
      }
    } else if (currentSubContentIndex === 0) {
      if (currentContent.mainContent.is_free) {
        found = true;
      }
    }
    if (!found) {
      for (let i = currentContentIndex - 1; i >= 0; i -= 1) {
        const prevContent = sortedContents[i];
        for (let j = prevContent.subContents.length - 1; j >= 0; j -= 1) {
          if (prevContent.subContents[j].is_free) {
            found = true;
            break;
          }
        }
        if (!found && prevContent.mainContent.is_free) {
          found = true;
        }
        if (found) break;
      }
    }
    return !found;
  };
  // Handle content card click
  const handleContentClick = (Id) => {
    setContentId(Id);

    // Find and set the indexes for the clicked content
    let foundContentIndex = -1;
    let foundSubIndex = -1;

    sortedContents.forEach((content, index) => {
      if (content.mainContent._id === Id) {
        foundContentIndex = index;
        foundSubIndex = -1;
      } else {
        content.subContents.forEach((sub, subIndex) => {
          if (sub._id === Id) {
            foundContentIndex = index;
            foundSubIndex = subIndex;
          }
        });
      }
    });

    if (foundContentIndex !== -1) {
      setCurrentContentIndex(foundContentIndex);
      setCurrentSubContentIndex(foundSubIndex);
    }
  };

  console.log(schoolcontentDetails);

  const TABS = [];

  const hasAcademyPlatform = (platforms) =>
    Array.isArray(platforms) && platforms.some((p) => p.type === 'SCHOOL');

  const contentMaterials = schoolcontentDetails?.content?.content_materials || {};
  console.log('contentMaterials:', contentMaterials);
  if (
    hasAcademyPlatform(contentMaterials?.video?.platforms) &&
    contentMaterials?.video?.video_id
    // !hasSubContents
  ) {
    TABS?.push({
      value: 'video',
      label: 'Video',
      icon: <PlayCircleIcon fontSize="small" />,
    });
  }

  if (
    contentMaterials?.trainer_ppt?.document_url?.url &&
    hasAcademyPlatform(contentMaterials?.trainer_ppt?.platforms)
  ) {
    TABS?.push({
      value: 'trainerPPT',
      label: 'Trainer PPT',
      icon: <DescriptionIcon fontSize="small" />,
    });
  }

  if (
    contentMaterials?.activity_sheet?.document_url?.url &&
    hasAcademyPlatform(contentMaterials?.activity_sheet?.platforms)
  ) {
    TABS.push({
      value: 'activity_sheet',
      label: 'Activity Sheet',
      icon: <AssignmentIcon fontSize="small" />,
    });
  }

  if (
    contentMaterials?.student_material?.document_url?.url &&
    hasAcademyPlatform(contentMaterials?.student_material?.platforms)
  ) {
    TABS.push({
      value: 'student_material',
      label: 'Student Material',
      icon: <AssignmentIcon fontSize="small" />,
    });
  }

  if (
    contentMaterials?.trainer_material?.document_url?.url &&
    hasAcademyPlatform(contentMaterials?.trainer_material?.platforms)
  ) {
    TABS.push({
      value: 'trainer_material',
      label: 'Trainer Material',
      icon: <AssignmentIcon fontSize="small" />,
    });
  }

  console.log(TABS);

  return (
    <Box>
      <MetaHelmet title="Content" />

      {(loading || studentLoading) && <LinearProgress color="warning" />}
      <Grid container spacing={3} pt={3}>
        <Grid item xs={12} md={3}>
          <Box sx={{ border: '1px solid #E9ECEE', borderRadius: 2, minHeight: '500px' }}>
            <CourseContentsCard
              schoolCourses={courseData}
              courseDetails={courseDetails}
              schoolContents={schoolContentsAll}
              onContentClick={handleContentClick}
              Id={contentId}
              studentProfile={schoolUserProfile}
              isSubscribed={isSubscribed}
            />
          </Box>
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handleSetPage}
                className="custom-pagination"
                sx={{
                  '& .MuiPaginationItem-root': {
                    color: 'text.primary',
                  },
                  '& .Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                  },
                }}
              />
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={9} sx={{ px: 2 }}>
          <>
            {/* Breadcrumb and Navigation Buttons */}
            {/* <Stack direction="row" alignItems="center" spacing={0} mx={2} mb={2} color="GrayText">
              <IconButton onClick={() => navigate(paths.public.academy_landing)}>
                <HomeIcon fontSize="small" />
              </IconButton> */}
            {/* Breadcrumb links */}
            {/* <Link
                to={paths.public.student_courses}
                style={{ textDecoration: 'none', color: 'GrayText' }}
              >
                <Typography variant="subtitle2">/&nbsp; My Learning</Typography>
              </Link>
              <Link
                to={paths.public.course_view(courseTitle)}
                style={{ textDecoration: 'none', color: 'GrayText' }}
              >
                <Typography variant="subtitle2">&nbsp; /&nbsp; Course Details</Typography>
              </Link>
            </Stack> */}

            <Box mb={2} mx={2} mt={2}>
              <Typography fontSize={24} fontWeight={700}>
                {schoolcontentDetails?.content?.main_content?.title ||
                  schoolcontentDetails?.content?.title}
              </Typography>
            </Box>

            <Stack mt={2} mx={2}>
              <Stack alignItems="center" flexDirection="column" justifyContent="space-between">
                <Stack
                  flexDirection={{ xs: 'column', sm: 'row' }}
                  alignItems="center"
                  justifyContent="space-between"
                  gap={2}
                  width="100%"
                >
                  <Tabs
                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}
                    sx={{
                      '& .MuiTabs-indicator': { backgroundColor: '#1A447B' },
                      width: '100%',
                      borderBottom: '1px solid #E9ECEE',
                    }}
                  >
                    {TABS?.map((tab) => (
                      <Tab
                        key={tab.value}
                        value={tab.value}
                        label={
                          <Stack direction="row" alignItems="center" gap={1}>
                            {tab.icon}
                            {tab.label}
                          </Stack>
                        }
                        sx={{
                          '&.Mui-selected': {
                            color: '#1A447B',
                            '& svg': { color: '#1A447B' },
                          },
                          textTransform: 'none',
                          color: 'text.secondary',
                          '& svg': {
                            color: 'text.secondary',
                            fontSize: '1.2rem',
                          },
                        }}
                      />
                    ))}
                  </Tabs>
                  {/* {activeTab === 'video' && ( */}
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={{ xs: 2, sm: 1 }}
                    width={{ xs: '100%', sm: 'auto' }}
                    mt={{ xs: 2, sm: 0 }}
                  >
                    {/* Previous Button */}
                    {/* Previous Button */}
                    <NavigationButton
                      label="Previous"
                      isMobile={isMobile}
                      onClick={handlePrevious}
                      disabled={isPreviousDisabled()}
                      getTitle={getPreviousContentTitle}
                      icon={
                        <SkipPreviousIcon
                          fontSize="small"
                          sx={{
                            color: isPreviousDisabled() ? '#ACACAC' : '#121212',
                          }}
                        />
                      }
                    />

                    {/* Next Button */}
                    <NavigationButton
                      label="Next"
                      isMobile={isMobile}
                      onClick={handleNext}
                      disabled={isNextDisabled()}
                      getTitle={getNextContentTitle}
                      icon={
                        <SkipNextIcon
                          fontSize="small"
                          sx={{
                            color: isNextDisabled() ? '#ACACAC' : '#121212',
                          }}
                        />
                      }
                    />
                  </Box>
                  {/* )} */}
                </Stack>

                {schoolcontentDetails?.content?.is_sub_content && (
                  <Stack direction="row" alignItems="start" px={2} my={2} gap={1} width="100%">
                    <CardMedia component="img" image={BookImage} sx={{ width: 20, height: 20 }} />
                    <Typography fontWeight="bold">
                      {schoolcontentDetails?.content?.title}
                    </Typography>
                  </Stack>
                )}

                {loading && (
                  <Stack sx={{ mt: 2, minHeight: '100vh' }}>
                    <DashboardLoading />
                  </Stack>
                )}

                {!loading && contentId && (
                  <TabContent
                    activeTab={activeTab}
                    isMaincontentVideo={checkIfMaincontentVideo}
                    schoolCourses={courseData}
                    schoolContentsAll={schoolContentsAll}
                    handleNext={handleNext}
                    getTitle={getNextContentTitle}
                  />
                )}

                {!loading && !contentId && (
                  <Stack sx={{ mt: 4 }} alignItems="center">
                    <Typography variant="h6">No accessible content available.</Typography>
                  </Stack>
                )}
              </Stack>
            </Stack>
          </>
        </Grid>
      </Grid>
    </Box>
  );
}
const NavigationButton = ({ label, onClick, disabled, getTitle, icon, isMobile }) => (
  <Button
    variant="outlined"
    onClick={onClick}
    disabled={disabled}
    sx={{
      color: disabled ? '#ACACAC' : '#121212',
      borderColor: '#ACACAC',
      textTransform: 'none',
      borderRadius: '5px',
      padding: '3px 10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: { xs: '100%', sm: '129px' },
      height: '48px',
      overflow: 'hidden',
      position: 'relative',
      '&.Mui-disabled': {
        color: '#ACACAC',
        borderColor: '#ACACAC',
      },
    }}
  >
    <Stack alignItems="center" display="flex" flexDirection="row" spacing={1}>
      {icon}
      <Typography
        variant="body2"
        sx={{
          fontWeight: 400,
          fontSize: '12px',
          color: disabled ? '#ACACAC' : '#121212',
        }}
      >
        {label}
      </Typography>
    </Stack>
    <Box
      sx={{
        width: '120%',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        mb: -0.5,
        px: 2,
      }}
    >
      {isMobile ? (
        // Mobile: always auto-scroll
        <m.div
          style={{ display: 'inline-block' }}
          initial={{ x: 0 }}
          animate={{ x: '-100%' }}
          transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
        >
          <Typography sx={{ color: '#121212', fontWeight: 500, fontSize: '14px' }}>
            {getTitle()}
          </Typography>
        </m.div>
      ) : (
        // Desktop: scroll on hover
        <m.div
          style={{ display: 'inline-block' }}
          initial={{ x: 0 }}
          whileHover={{ x: '-100%' }}
          transition={{ duration: 4, ease: 'linear' }}
        >
          <Typography sx={{ color: '#121212', fontWeight: 500, fontSize: '14px' }}>
            {getTitle()}
          </Typography>
        </m.div>
      )}
    </Box>
  </Button>
);

NavigationButton.propTypes = {
  label: PropType.any,
  onClick: PropType.any,
  disabled: PropType.any,
  getTitle: PropType.any,
  icon: PropType.any,
  isMobile: PropType.any,
};
SchoolContentView.propTypes = {
  minimal: PropType.bool,
};
