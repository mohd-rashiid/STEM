import { useSnackbar } from 'notistack';
import { useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import FlagIcon from '@mui/icons-material/Flag';
import GroupIcon from '@mui/icons-material/Group';
import SchoolIcon from '@mui/icons-material/School';
import PeopleIcon from '@mui/icons-material/People';
import RedeemIcon from '@mui/icons-material/Redeem';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import Person3Icon from '@mui/icons-material/Person3';
import PortraitIcon from '@mui/icons-material/Portrait';
import HandshakeIcon from '@mui/icons-material/Handshake';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';

import { paths } from 'src/routes/routes/paths';

import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { getSidebarItemCountData } from 'src/server/api/dashboard';

import Iconify from 'src/components/iconify';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

// ----------------------------------------------------------------------


export function useNavData() {
  const { role } = useGetRoles();
  const dispatch = useDispatch()
  const { enqueueSnackbar } = useSnackbar();

  const { data: partnerType } = useGetEncryptLocalData('partnerType');
  const { profile, sidebarCounts } = useSelector((state) => ({
    profile: state.partner.profile,
    sidebarCounts: state.dashboard.sidebarCounts,
  }));

  console.log(sidebarCounts);

  useEffect(() => {
    const credentials = {
      userType: role,
      enqueueSnackbar,
    };
    dispatch(getSidebarItemCountData(credentials))

  }, [dispatch, enqueueSnackbar, role])


  const type = partnerType || profile?.type;



  // sidebar data block
  const adminSideBarData = useMemo(() => [
    {
      subheader: 'Dashboard',
      items: [
        { title: 'Dashboard', path: `${paths.dashboard.root}/app`, icon: <DashboardIcon /> },
        {
          title: 'Sales', path: paths.dashboard.sale, icon: icon('ic_order'),
          // info: <Label color="error">+32</Label>,
        },
        // { title: 'Sales Items', path: paths.dashboard.sale_items, icon: icon('ic_ecommerce') },
      ],
    },
    {
      subheader: 'PARTNER',
      items: [
        { title: 'Partners', path: paths.dashboard.partner, icon: icon('ic_user') },
        { title: 'Partner Types', path: paths.dashboard.partner_type, icon: <GroupIcon /> },
        {
          title: 'Partner Commission',
          path: paths.dashboard.partner_commission,
          icon: <ChecklistRtlIcon />,
        },
        { title: 'Earnings', path: paths.dashboard.earnings, icon: icon('ic_invoice') },
      ],
    },
    {
      subheader: 'LMS',
      items: [
        { title: 'Lab Models ', path: paths.dashboard.labModel, icon: <ModelTrainingIcon /> },
        { title: 'Schools', path: paths.dashboard.school, icon: <SchoolIcon /> },
        // { title: 'Old Schools', path: paths.dashboard.schoolOld, icon: <SchoolIcon /> },
        { title: 'School Users', path: paths.dashboard.school_user, icon: <PortraitIcon /> },
        {
          title: 'Support Material',
          path: paths.dashboard.supportMaterial,
          icon: icon('ic_booking'),
        },
        { title: 'Course', path: paths.dashboard.course, icon: icon('ic_external') },
        { title: 'Exams', path: paths.dashboard.exams, icon: <NoteAltIcon /> },
        { title: 'Student', path: paths.dashboard.students, icon: <Person3Icon /> },
        {
          title: 'Student Certificates',
          path: paths.dashboard.student_certificates,
          icon: <RedeemIcon />,
        },
        // { title: 'Course Order ', path: paths.dashboard.course_orders, icon: <PortraitIcon /> },
      ],
    },

    {
      subheader: 'SETTINGS',
      items: [
        { title: 'Countries', path: paths.dashboard.country, icon: <FlagIcon /> },
        {
          title: 'Settings',
          path: paths.dashboard.settings,
          icon: <Iconify icon="solar:settings-bold-duotone" width={24} />,
        },
        // { title: 'User', path: paths.dashboard.country, icon: <FlagIcon /> },

        // {
        //   title: 'users',
        //   path: `user`,
        //   icon: icon('ic_user'),
        //   children: [
        //     { title: 'four', path: `four` },
        //     { title: 'five', path: `five` },
        //   ],
        // },
      ],
    },
  ], []);

  const partnerSideBarData = useMemo(() => [
    {
      items: [
        {
          title: 'Dashboard',
          path: `${paths.dashboard.root}/app`,
          icon: <DashboardIcon />,
        },
        { title: 'Earnings', path: paths.dashboard.earnings, icon: icon('ic_invoice') },
        { title: 'Sales', path: paths.dashboard.sale, icon: icon('ic_order') },
        { title: 'Sales Items', path: paths.dashboard.sale_items, icon: icon('ic_ecommerce') },
        {
          title: 'Partnered Schools',
          path: paths.dashboard.partnership_schools,
          icon: icon('ic_banking'),
        },
      ],
    },
  ], []);

  const schoolSideBarData = useMemo(() => [
    {
      // subheader: 'Dashboard',
      items: [
        { title: 'Dashboard', path: `${paths.dashboard.root}/app`, icon: <DashboardIcon /> },
        { title: 'Profile', path: paths.dashboard.school_profile, icon: icon('ic_banking') },
        { title: 'Courses', path: paths.dashboard.course, icon: icon('ic_order') },
        { title: 'My Lab', path: paths.dashboard.lab, icon: icon('ic_ecommerce') },
      ],
    },

    // {
    //   subheader: 'LMS',
    //   items: [{ title: 'Courses', path: paths.dashboard.course, icon: <FlightClassTwoToneIcon /> }],
    // },
  ], []);
  // sidebar data block  


  const data = useMemo(() => {
    const handleSideBarDataWithRole = () => {
      switch (role) {
        case 'super_admin':
          return adminSideBarData;
        case 'partner':
          switch (type) {
            case 'country_head':
              return [
                ...partnerSideBarData,
                {
                  subheader: 'Extra',
                  isCountryHead: true,
                  items: [
                    { title: 'Partners', path: paths.dashboard.partner, icon: <HandshakeIcon /> },
                    {
                      title: 'Partner Type',
                      path: paths.dashboard.partner_type,
                      icon: <PeopleIcon />,
                    },
                    {
                      title: 'Partner Commission',
                      path: paths.dashboard.partner_commission,
                      icon: <ChecklistRtlIcon />,
                    },
                  ],
                },
              ];

            // case 'sub_head':
            //   return [
            //     ...partnerSideBarData,
            //     {
            //       subheader: 'Extra',
            //       isCountryHead: true,
            //       items: [
            //         { title: 'Partners', path: paths.dashboard.partner, icon: <AutoStoriesIcon /> },
            //       ],
            //     },
            //   ];

            default:
              return partnerSideBarData;
          }
        case 'school_user':
          return schoolSideBarData;
        default:
          return [];
      }
    };

    return handleSideBarDataWithRole();
  }, [adminSideBarData, partnerSideBarData, role, schoolSideBarData, type]);

  return data;
}

// export function useNavData() {
//   const data = useMemo(() => adminSideBarData, []);

//   return data;
// }

// const ICONS = {
//   job: icon('ic_job'),
//   blog: icon('ic_blog'),
//   chat: icon('ic_chat'),
//   mail: icon('ic_mail'),
//   user: icon('ic_user'),
//   file: icon('ic_file'),
//   lock: icon('ic_lock'),
//   tour: icon('ic_tour'),
//   order: icon('ic_order'),
//   label: icon('ic_label'),
//   blank: icon('ic_blank'),
//   kanban: icon('ic_kanban'),
//   folder: icon('ic_folder'),
//   banking: icon('ic_banking'),
//   booking: icon('ic_booking'),
//   invoice: icon('ic_invoice'),
//   product: icon('ic_product'),
//   calendar: icon('ic_calendar'),
//   disabled: icon('ic_disabled'),
//   external: icon('ic_external'),
//   menuItem: icon('ic_menu_item'),
//   ecommerce: icon('ic_ecommerce'),
//   analytics: icon('ic_analytics'),
//   dashboard: icon('ic_dashboard'),
// };
