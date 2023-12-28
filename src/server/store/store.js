import { configureStore } from '@reduxjs/toolkit';

import appReducer from './app';
import authReducer from './auth';
import saleReducer from './sale';
import leaveReducer from './leave';
import ClassReducer from './class';
import commonReducer from './common';
import ReviewReducer from './review';
import schoolReducer from './school';
import CourseReducer from './courses';
import holidayReducer from './holiday';
import enquiryReducer from './enquiry';
import CountryReducer from './country';
import partnerReducer from './partner';
import earningReducer from './earning';
import saleItemReducer from './saleItem';
import labModelReducer from './labModel';
import dashboardReducer from './dashboard';
import schoolUserReducer from './schoolUser';
import partnerTypeReducer from './partnerType';
import schoolClassReducer from './schoolClass';
import appointmentsReducer from './appointments';
import schoolCourseReducer from './schoolCourse';
import schoolDivisionReducer from './schoolDivision';
import partnerCommissionReducer from './partnerCommission';

export default configureStore({
  reducer: {
    common: commonReducer,
    auth: authReducer,
    partnerType: partnerTypeReducer,
    appointment: appointmentsReducer,
    enquiry: enquiryReducer,
    leave: leaveReducer,
    holiday: holidayReducer,
    app: appReducer,
    dashboard: dashboardReducer,
    reviews: ReviewReducer,
    country: CountryReducer,
    partner: partnerReducer,
    saleItem: saleItemReducer,
    Course: CourseReducer,
    sale: saleReducer,
    school: schoolReducer,
    partnerCommission: partnerCommissionReducer,
    labModel: labModelReducer,
    schoolUser: schoolUserReducer,
    class: ClassReducer,
    schoolClass: schoolClassReducer,
    schoolCourse: schoolCourseReducer,
    schoolDivision: schoolDivisionReducer,
    earning: earningReducer,
  },
});
