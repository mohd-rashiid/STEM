import { configureStore } from '@reduxjs/toolkit';

import appReducer from './app';
import examReducer from './exam'
import authReducer from './auth';
import saleReducer from './sale';
import ClassReducer from './class';
import commonReducer from './common';
import schoolReducer from './school';
import CourseReducer from './courses';
import sessionReducer from './session';
import holidayReducer from './holiday';
import enquiryReducer from './enquiry';
import CountryReducer from './country';
import partnerReducer from './partner';
import earningReducer from './earning';
import addressReducer from './address';
import contentReducer from './content';
import settingsReducer from './settings';
import saleItemReducer from './saleItem';
import labModelReducer from './labModel';
import dashboardReducer from './dashboard';
import schoolUserReducer from './schoolUser';
import partnerTypeReducer from './partnerType';
import schoolClassReducer from './schoolClass';
import schoolCourseReducer from './schoolCourse';
import schoolDivisionReducer from './schoolDivision';
import supportMaterialReducer from './supportMaterial';
import partnerCommissionReducer from './partnerCommission';
import studentReducer from './student'

export default configureStore({
  reducer: {
    common: commonReducer,
    auth: authReducer,
    partnerType: partnerTypeReducer,
    enquiry: enquiryReducer,
    holiday: holidayReducer,
    app: appReducer,
    dashboard: dashboardReducer,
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
    address: addressReducer,
    session: sessionReducer,
    content: contentReducer,
    settings: settingsReducer,
    supportMaterial: supportMaterialReducer,
    exam: examReducer,
    student:studentReducer
  },
});
