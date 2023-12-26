import { useMemo } from 'react';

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
          { title: 'Country', path: `${baseRoute}/country`, icon: icon('ic_ecommerce') },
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
