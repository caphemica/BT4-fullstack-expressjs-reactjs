import axios from 'axios'
// set config defaults when creating the instance
const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL
});

// alter defaults after instance has been created
// add a request interceptor
instance.interceptors.request.use(function (config) {
    // do something before request is sent
    config.headers.Authorization = `Bearer ${localStorage.getItem("access_token")}`;
    return config;
}, function (error) { 
    // do something with request error
    return Promise.reject(error);
 });

 // add a response interceptor
 instance.interceptors.response.use(function (response) {
   // any status code that lie within the range of 2xx cause this function to trigger
   // do something with response data
   if (response && response.data) return response.data;
   return response;
 }, function (error) {
   // any status code that lie outside the range of 2xx cause this function to trigger
   // do something with response error
   if(error?.response?.data) return error?.response?.data;
   return Promise.reject(error);
 });

 export default instance;