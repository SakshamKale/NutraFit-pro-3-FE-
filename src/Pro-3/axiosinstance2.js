import axios from 'axios';
import { API_BASE, AUTH_TIMEOUT_MS } from './apiConfig';
import { getForm, parseRequestBody, saveForm } from './localStore';

const userApi2 = axios.create({
  baseURL: `${API_BASE}/form/`,
  timeout: AUTH_TIMEOUT_MS,
});

userApi2.interceptors.response.use(
  (res) => {
    const url = res.config?.url || '';
    if (String(url).includes('addformdata') && res.data?.Success) {
      saveForm(parseRequestBody(res.config?.data));
    }
    return res;
  },
  (error) => {
    const url = error.config?.url || '';
    const method = String(error.config?.method || '').toLowerCase();

    if (method === 'get' && String(url).includes('getformdata')) {
      return Promise.resolve({ data: getForm(), status: 200, config: error.config });
    }

    if (method === 'post' && String(url).includes('addformdata')) {
      const local = saveForm(parseRequestBody(error.config?.data));
      return Promise.resolve({ data: local, status: 200, config: error.config });
    }

    return Promise.reject(error);
  }
);

export default userApi2;
