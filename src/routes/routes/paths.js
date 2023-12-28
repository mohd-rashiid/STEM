// ----------------------------------------------------------------------

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
};

// ----------------------------------------------------------------------

export const paths = {
  public: {
    partner_registration: '/partner-registration',
    school_registration: '/school-registration',
  },
  // AUTH
  auth: {
    login: `${ROOTS.AUTH}/login`,
    register: `${ROOTS.AUTH}/register`,
    set_role: `${ROOTS.AUTH}/select-user-role`,
    logout: `${ROOTS.AUTH}/logout`,
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    profile: `${ROOTS.DASHBOARD}/profile`,

    country: `${ROOTS.DASHBOARD}/country`,

    partner_view: (id) => `${ROOTS.DASHBOARD}/partner/${id}`,
    partner: `${ROOTS.DASHBOARD}/partner`,
    partner_type: `${ROOTS.DASHBOARD}/partner-type`,

    saleItem: `${ROOTS.DASHBOARD}/saleItem`,
    saleItem_view: (id) => `${ROOTS.DASHBOARD}/saleItem/singleView/${id}`,
    saleItem_update: (id) => `${ROOTS.DASHBOARD}/saleItem/update/${id}`,

    sale: `${ROOTS.DASHBOARD}/sale`,
    sale_view: (id) => `${ROOTS.DASHBOARD}/sale/${id}`,

    labModel: `${ROOTS.DASHBOARD}/labModel`,

    school: `${ROOTS.DASHBOARD}/school`,
    school_view: (id) => `${ROOTS.DASHBOARD}/school/${id}`,

    school_user: `${ROOTS.DASHBOARD}/schoolUser`,
    school_user_update: `${ROOTS.DASHBOARD}/school/update`,

    class: `${ROOTS.DASHBOARD}/class`,

    course: `${ROOTS.DASHBOARD}/course`,
    course_view: (id) => `${ROOTS.DASHBOARD}/course/${id}`,

    kit: `${ROOTS.DASHBOARD}/kit`,

    earnings: `${ROOTS.DASHBOARD}/earnings`,
  },
};
