import axios from 'axios';
import { API_BASE, AUTH_TIMEOUT_MS } from './apiConfig';
import { loginUser, mirrorUser, parseRequestBody, setSession, signupUser } from './localStore';

function isServerAuthFailure(error) {
  const status = error.response?.status;
  return Boolean(status && status < 500 && error.response?.data?.Message);
}

const userApi = axios.create({
  baseURL: `${API_BASE}/data/`,
  timeout: AUTH_TIMEOUT_MS,
});

function isAuthPath(url, name) {
  return String(url || '').includes(name);
}

userApi.interceptors.response.use(
  (res) => {
    const url = res.config?.url || '';
    const body = parseRequestBody(res.config?.data);
    if (isAuthPath(url, 'getdata') && res.data?.Success && body.email) {
      setSession(body.email);
    }
    if (isAuthPath(url, 'adddata') && res.data?.Success && body.email && body.password) {
      mirrorUser(body.email, body.password);
    }
    return res;
  },
  (error) => {
    const url = error.config?.url || '';
    const body = parseRequestBody(error.config?.data);
    const method = String(error.config?.method || '').toLowerCase();

    if (method === 'post' && isAuthPath(url, 'getdata')) {
      const local = loginUser(body.email, body.password);
      if (local.Success) {
        return Promise.resolve({ data: local, status: 200, config: error.config });
      }
      if (isServerAuthFailure(error)) {
        return Promise.reject(error);
      }
      return Promise.resolve({ data: local, status: 200, config: error.config });
    }

    if (method === 'post' && isAuthPath(url, 'adddata')) {
      if (isServerAuthFailure(error)) {
        return Promise.reject(error);
      }
      const local = signupUser(body.email, body.password);
      return Promise.resolve({ data: local, status: 200, config: error.config });
    }

    return Promise.reject(error);
  }
);

export default userApi;
