import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

import Cookies from 'js-cookie';
import { message } from 'antd/es';
import API_URL from '@/utils/apiUri';

interface APICallParams {
  methodName: string;
  apiUrl: string;
  body?: Record<string, any>; // You might want to specify a more specific type
  params?: Record<string, any>; // Parameters to be sent in the URL
  query?: Record<string, any>; // Parameters to be appended to the URL
  options?: Record<string, any>; // Axios request configuration options
}
const Methods = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  DELETE: 'delete',
};
// Track the status of token refresh
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

axios.interceptors.request.use(
  (config: any) => {
    const accessToken = Cookies.get('token');

    const updatedHeaders = {
      ...config.headers,
      Accept: 'application/json',
      'Access-Control-Allow-Origin': '*',
    };

    if (accessToken) {
      updatedHeaders.Authorization = `Bearer ${accessToken}`;
    }

    return {
      ...config,
      headers: updatedHeaders,
    };
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  async (response: AxiosResponse) => {
    // Handle normal responses
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if the response is a 401 and the request hasn't been retried yet
    if (error.response?.status === 401) {

      isRefreshing = true;

      const refreshToken = Cookies.get('refreshToken');
      if (!refreshToken) {
        // No refresh token, redirect to login
        // navigateToLogin();
        return Promise.reject(error);
      }
      try {
        const accessToken = Cookies.get('token');
        const body = { accessToken, refreshToken };

        let fullUrl = API_URL.base + 'auth-user/refresh-token';
        // Call refresh token API

        const refreshTokenData = await axios.post(fullUrl, body);
        if (refreshTokenData.data.apiStatus) {

          const newAccessToken = refreshTokenData?.data?.apiData?.accessToken;
          const newRefreshToken = refreshTokenData?.data?.apiData?.refreshToken;
          Cookies.set('token', newAccessToken);
          Cookies.set('refreshToken', newRefreshToken);
          axios.defaults.headers['Authorization'] = `Bearer ${newAccessToken}`;

          // Retry all queued requests
          processQueue(null, newAccessToken);

          // Retry the original failed request
          return axios(originalRequest);
        }
        // Update tokens

      } catch (err) {
        // Refresh token failed, clear tokens and redirect to login
        processQueue(err, null);
        Cookies.remove('token');
        Cookies.remove('refreshToken');
        localStorage.clear();
        // navigateToLogin();
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    // If the error is not a 401 or refresh fails
    return Promise.reject(error);
  }
);

const navigateToLogin = () => {
  message.error("Session expired. Please log in again.");
  // window.location.href = '/login'; // Adjust to your login page route
};


const makeHttpRequest = async (
  method: 'get' | 'post' | 'put' | 'delete',
  url: string,
  body: any = null,
  options: AxiosRequestConfig = {}
): Promise<AxiosResponse> => {
  try {
    // Determine the content type
    const isFormData = body instanceof FormData;
    const headers = isFormData
      ? { 'Content-Type': 'multipart/form-data' }
      : { 'Content-Type': 'application/json' };

    // Merge headers with any options.headers
    const mergedHeaders = { ...headers, ...options.headers };

    const response = await axios({
      method,
      url,
      data: body,
      headers: mergedHeaders,
      ...options,
    });

    return response.data;
  } catch (error: any) {
    return error.response;
  }
};

const makeAPICall = async ({
  methodName,
  apiUrl,
  body,
  params,
  query,
  options,
}: APICallParams): Promise<AxiosResponse | undefined> => {
  let fullUrl = API_URL.base + apiUrl; // Use a new variable `fullUrl`
  // let fullUrl =(apiUrl?.toLocaleLowerCase()?.includes('subscription')?API_URL.baseForSubscription: API_URL.base) + apiUrl; // Use a new variable `fullUrl`
  if (apiUrl?.toLocaleLowerCase()?.includes('getplans') || apiUrl?.toLocaleLowerCase()?.includes('subscription/create')) {
    fullUrl = API_URL.baseForSubscription + apiUrl;
  }
  if (params) {
    fullUrl += `/${params}`;
  }
  if (query) {
    const queryString = new URLSearchParams(query).toString();
    if (queryString) {
      fullUrl += `?${queryString}`;
    }
  }

  switch (methodName) {
    case Methods.GET:
      return makeHttpRequest('get', fullUrl, null, options);
    case Methods.POST:
      return makeHttpRequest('post', fullUrl, body, options);
    case Methods.PUT:
      return makeHttpRequest('put', fullUrl, body, options);
    case Methods.DELETE:
      // For DELETE, axios expects the body to be in the config object
      return makeHttpRequest('delete', fullUrl, body, {
        ...options,
        data: body,
      });
    default:
      return Promise.reject(new Error('Invalid methodName'));
  }
};

const service = {
  Methods,
  API_URL,
  makeAPICall,
};

export default service;
