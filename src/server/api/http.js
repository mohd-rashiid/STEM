import axiosApi from 'axios';

// eslint-disable-next-line import/no-cycle
import { useGetRoles, useGetToken, useGetOtpToken } from 'src/hooks/useHandleSessions';

export const TOKEN_PREFIX = 'token';
export const OTPTOKEN_PREFIX = 'otpToken';

const env = 'dev'; // dev prod

export const frontEndUrlProd = 'https://stem-xpert.com';
export const frontEndUrlDev = 'https://test.stem-xpert.com';

export const centerDevFrontEndUrl = 'https://test-center.stem-xpert.com/';
export const centerProdFrontEndUrl = 'https://centre.stem-xpert.com/';

export const learningCenterUrl = env === 'prod' ? centerProdFrontEndUrl : centerDevFrontEndUrl;

export const academyDev = 'https://test-academy.stem-xpert.com/';
export const academyProd = 'https://academy.stem-xpert.com/';

export const academyURL = env === 'dev' ? academyDev : academyProd;

export const frontEndUrl = env === 'prod' ? frontEndUrlProd : frontEndUrlDev;

export const DEV_BASE_URL = 'https://test.api.stem-xpert.com/';
export const PRO_BASE_URL = 'https://api.stem-xpert.com/';
export const LOC_BASE_URL = 'http://192.168.1.20:8080/';

export const RESOURCE_BASE_URL = '/file/v5/admin/upload/folder';
export const RESOURCE_DELETE_URL = '/file/v5/admin/delete';

export const backendEndUrl = env === 'prod' ? PRO_BASE_URL : DEV_BASE_URL;

const axios = axiosApi.create({
  baseURL: env === 'prod' ? PRO_BASE_URL : DEV_BASE_URL,
});

axios.interceptors.request.use(
  (config) => {
    const { token } = useGetToken(TOKEN_PREFIX);
    const { token: otpToken } = useGetOtpToken(OTPTOKEN_PREFIX);

    const { role } = useGetRoles();

    if (token || otpToken) {
      config.headers.authorization = otpToken ? `Bearer ${otpToken}` : `Bearer ${token}`;
    }

    const handleDashboardApp = () => {
      switch (role) {
        case 'super_admin':
          return 'admin';
        case 'partner':
          return 'partner';
        case 'school_user':
          return 'school-user';
        case 'student':
          return 'student';
        case 'member':
          return 'member';
        default:
          return '';
      }
    };

    if (config && config.url && config.url.includes('/admin')) {
      const parts = config.url.split('/admin');
      config.url = `${parts[0]}/${handleDashboardApp()}${parts[1]}`;
    }
    return config;
  },
  (error) => error
);

axios.interceptors.response.use(
  (response) => response,
  (err) => {
    console.error(err.response.status);
    // if (err.response.status === 401) {
    //   sessionStorage.clear('token');
    //   window.location.replace(paths.public.landing);
    //   return Promise.reject(err);
    // }
    return Promise.reject(err);
  }
);

export async function get(url, config = {}) {
  return axios.get(url, { ...config }).then((response) => response.data);
}

export async function post(url, data, config = {}) {
  return axios.post(url, { ...data }, { ...config }).then((response) => response.data);
}

export async function put(url, data, config = {}) {
  return axios.put(url, { ...data }, { ...config }).then((response) => response.data);
}

export async function patch(url, data, config = {}) {
  return axios.patch(url, { ...data }, { ...config }).then((response) => response.data);
}

export async function del(url, config = {}) {
  return axios.delete(url, { ...config }).then((response) => response.data);
}

// axios.interceptors.request.use(
//   (config) => {
//     const { token } = useGetToken(TOKEN_PREFIX);
//     const { role } = useGetRoles();

//     if (token) {
//       config.headers.authorization = `Bearer ${token}`;
//     }
//     const handleDashboardApp = () => {
//       switch (role) {
//         case 'super_admin':
//           return 'admin';
//         case 'partner':
//           return 'partner';
//         case 'school_user':
//           return 'school';
//         default:
//           return '';
//       }
//     };

//     if (config && config.url && config.url.includes("/admin")) {
//       const parts = config.url.split("/admin")
//       config.url = ${parts[0]}/${handleDashboardApp()}${parts[1]}
//     }
//     return config;
//   },

//   (error) => error
// );
