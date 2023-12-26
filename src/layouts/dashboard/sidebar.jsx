import { useMemo } from 'react';

import FlagIcon from '@mui/icons-material/Flag';
import GroupIcon from '@mui/icons-material/Group';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CrisisAlertIcon from '@mui/icons-material/CrisisAlert';
import FlightClassTwoToneIcon from '@mui/icons-material/FlightClassTwoTone';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import SchoolIcon from '@mui/icons-material/School';
import PortraitIcon from '@mui/icons-material/Portrait';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

// ----------------------------------------------------------------------

export function useNavData() {
  const baseRoute = '/dashboard';
  const data = useMemo(
    () => [
      {
        subheader: 'Dashboard',
        items: [
          { title: 'one', path: `${baseRoute}/one`, icon: icon('ic_dashboard') },
          { title: 'two', path: `${baseRoute}/two`, icon: icon('ic_ecommerce') },
          { title: 'Country', path: `${baseRoute}/country`, icon: <FlagIcon /> },
          { title: 'Partner Type', path: `${baseRoute}/partner-type`, icon: <GroupIcon /> },
          { title: 'Partner', path: `${baseRoute}/partner`, icon: <HandshakeIcon /> },
          { title: 'Sale Item', path: `${baseRoute}/saleItem`, icon: <CrisisAlertIcon /> },
          { title: 'Sale ', path: `${baseRoute}/sale`, icon: <FlightClassTwoToneIcon /> },
          { title: 'Lab Model ', path: `${baseRoute}/labModel`, icon: <ModelTrainingIcon /> },
          { title: 'School', path: `${baseRoute}/school`, icon: <SchoolIcon /> },
          { title: 'School User', path: `${baseRoute}/schoolUser`, icon: <PortraitIcon /> },
        ],
      },

      // if need sub menu use this
      {
        subheader: 'management',
        items: [
          {
            title: 'user',
            path: `${baseRoute}/user`,
            icon: icon('ic_user'),
            children: [
              { title: 'four', path: `${baseRoute}/four` },
              { title: 'five', path: `${baseRoute}/five` },
            ],
          },
        ],
      },
    ],
    []
  );

  return data;
}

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
