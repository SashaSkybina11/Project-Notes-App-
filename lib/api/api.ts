import axios from "axios";

export const nextServer = axios.create({
  // Use the current app origin in the browser so auth works
  // even if Next dev starts on a different port.
  baseURL: "/api",
  withCredentials: true,
});
