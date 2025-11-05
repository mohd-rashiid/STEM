// ----------------------------------------------------------------------

// import registrations from "src/server/store/registrations";

const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
  LMS: '/academy',
};

// ----------------------------------------------------------------------
// TODO : add academy, school, partner under public object

export const paths = {
  public: {
    landing: '/landing',
    admin_login: '/admin-login',
    member_login: '/member-login',

    partner_login: '/partner-login',
    school_login: '/school-login',
    partner_regstration: '/partner/registration',
    company_promoter_regstration: '/company-promoter/registration',
    school_regstration: '/school-registration',
    home: `/home`,
    resource: `${ROOTS.LMS}/resource`,
    other_product_view: (title) => `/page/${title}`,
    verify_certificate: `/verify-certificate`,

    academy_landing: ROOTS.LMS,
    academy_login: '/academy-login',
    academy_regstration: '/academy-registration',
    course_view: (id) => `${ROOTS.LMS}/course/${id}`,
    course_content_view: (id) => `${ROOTS.LMS}/course/content/${id}`,
    school_course_content_view: (id) => `${ROOTS.LMS}/course/content/${id}`,

    quick_register: (id) => `/academy-quick-register/${id}`,
    course_checkout: (title) => `${ROOTS.LMS}/course/checkout/${title}`,
    student_courses: `${ROOTS.LMS}/courses`,
    payment_successpage: `${ROOTS.LMS}/payment-success`,

    // (id) => `${ROOTS.LMS}/payment-success/${id}`,
    payment_failurepage: (id) => `${ROOTS.LMS}/payment-failure/${id}`,
  },

  // AUTH
  auth: {
    // other_product_view: (title) => `/products/${title}`,
    // login: `${ROOTS.AUTH}/login/admin`,
    // login_partner: `${ROOTS.AUTH}/login/partner`,
    // login_school: `${ROOTS.AUTH}/login/school`,
    // login_academy: `${ROOTS.AUTH}/login/academy`,
    // register: `${ROOTS.AUTH}/register`,

    logout: `${ROOTS.AUTH}/logout`,

    // partner_registration: `${ROOTS.AUTH}/partner-registration`,
    // school_registration: `${ROOTS.AUTH}/school-registration`,
    // academy_registration: `${ROOTS.AUTH}/academy-registration`,

    create_password: (type, token) => `${ROOTS.AUTH}/create-password/:${type}/:${token}`,
    forgot_password_email: (type, token) => `${ROOTS.AUTH}/password/reset/:${type}/:${token}`,
    forgot_password: `${ROOTS.AUTH}/forgot-password`,
    password_verification: (type, token) => `${ROOTS.AUTH}/invitation/:${type}/:${token}`,

    exams: `${ROOTS.LMS}/exams`,
    exams_register: (id) => `${ROOTS.LMS}/exams/register/${id}`,
    exams_view: (studentExam, exam) => `${ROOTS.LMS}/exams/${studentExam}/${exam}`,
    exams_over: (id) => `${ROOTS.LMS}/exams/${id}/over`,
    student_profile: `${ROOTS.LMS}/student-profile`,
    verify_certificate: `${ROOTS.LMS}/verify-certificate`,
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    onBoarding: '/on-boarding',

    profile: `${ROOTS.DASHBOARD}/profile`,
    member_profile: `${ROOTS.DASHBOARD}/member-profile`,
    region: `${ROOTS.DASHBOARD}/region`,
    other_product: `${ROOTS.DASHBOARD}/other-products`,
    bulk_certificate: `${ROOTS.DASHBOARD}/bulk-certificate`,
    registrations: `${ROOTS.DASHBOARD}/registrations`,
    registration_view: (id) => `${ROOTS.DASHBOARD}/registration/${id}`,

    create_otherproduct: `${ROOTS.DASHBOARD}/create-otherproduct`,
    update_otherproduct: (id) => `${ROOTS.DASHBOARD}/update-otherproduct/${id}`,

    certificate: `${ROOTS.DASHBOARD}/certificate`,
    settings: `${ROOTS.DASHBOARD}/settings`,

    partner_view: (id) => `${ROOTS.DASHBOARD}/partner/${id}`,
    partner: `${ROOTS.DASHBOARD}/partner`,
    partner_type: `${ROOTS.DASHBOARD}/partner-type`,
    partner_resource: `${ROOTS.DASHBOARD}/resource`,

    sale: `${ROOTS.DASHBOARD}/sale`,
    sale_view: (id) => `${ROOTS.DASHBOARD}/sale/${id}`,

    labModel: `${ROOTS.DASHBOARD}/lab-model`,

    school: `${ROOTS.DASHBOARD}/school`,
    resource: `${ROOTS.DASHBOARD}/resources`,
    subscription: `${ROOTS.DASHBOARD}/subscription`,
    // class: `${ROOTS.DASHBOARD}/class`,
    schoolOld: `${ROOTS.DASHBOARD}/oldSchool`,

    school_view: (id) => `${ROOTS.DASHBOARD}/school/singleView/${id}`,
    school_update: (id) => `${ROOTS.DASHBOARD}/school/update/${id}`,

    memberRoles: `${ROOTS.DASHBOARD}/member-role`,
    memberRole_create: `${ROOTS.DASHBOARD}/member-role/create`,
    memberRole_view: (id) => `${ROOTS.DASHBOARD}/member-role/${id}`,

    members: `${ROOTS.DASHBOARD}/member`,
    learing_center: `${ROOTS.DASHBOARD}/learing-center`,
    sale_items: `${ROOTS.DASHBOARD}/sale-items`,
    partnership_schools: `${ROOTS.DASHBOARD}/partnership-schools`,
    partnership_schools_view: (id) => `${ROOTS.DASHBOARD}/partnership-schools/${id}`,
    partner_commission: `${ROOTS.DASHBOARD}/partner-income`,
    registrations_partner: `${ROOTS.DASHBOARD}/registrations-partner`,
    registration_view_partner: (id) => `${ROOTS.DASHBOARD}/registrations-view/${id}`,

    school_user: `${ROOTS.DASHBOARD}/schoolUser`,
    school_profile: `${ROOTS.DASHBOARD}/school-profile`,
    school_resource: `${ROOTS.DASHBOARD}/resource`,
    school_student: `${ROOTS.DASHBOARD}/student`,

    course: `${ROOTS.DASHBOARD}/course`,
    course_view: (id) => `${ROOTS.DASHBOARD}/course/${id}`,
    course_create: `${ROOTS.DASHBOARD}/course/create`,
    course_update: (id) => `${ROOTS.DASHBOARD}/course/update/${id}`,
    course_content_view: (id) => `${ROOTS.DASHBOARD}/course/content/${id}`,

    course_category: `${ROOTS.DASHBOARD}/course/category`,
    course_grade: `${ROOTS.DASHBOARD}/course/grade`,

    course_orders: `${ROOTS.DASHBOARD}/course-orders`,
    course_order_view: (id) => `${ROOTS.DASHBOARD}/course-order/${id}`,

    session_view: (id) => `${ROOTS.DASHBOARD}/session/${id}`,
    lab: `${ROOTS.DASHBOARD}/lab`,
    lab_single: (id) => `${ROOTS.DASHBOARD}/lab/${id}`,
    school_user_update: `${ROOTS.DASHBOARD}/school/update`,

    class: `${ROOTS.DASHBOARD}/class`,
    exams: `${ROOTS.DASHBOARD}/exam`,
    exam_view: (id) => `${ROOTS.DASHBOARD}/exam/${id}`,

    students: `${ROOTS.DASHBOARD}/students`,
    student_view: (id) => `${ROOTS.DASHBOARD}/student/${id}`,
    student_exams: `${ROOTS.DASHBOARD}/student-exams`,

    certificates: `${ROOTS.DASHBOARD}/certificates`,
    certificate_template: `${ROOTS.DASHBOARD}/certificate-template`,
    student_certificates: `${ROOTS.DASHBOARD}/student-certificates`,

    kit: `${ROOTS.DASHBOARD}/kit`,

    earnings: `${ROOTS.DASHBOARD}/earnings`,
    supportMaterial: `${ROOTS.DASHBOARD}/supportMaterial`,

    transactions: `${ROOTS.DASHBOARD}/transactions`,
  },
};

export const AuthRoles = {
  admin: 'Admin',
  partner: 'Partner',
  school: 'School',
  academy: 'Student',
  member: 'Member',
};
