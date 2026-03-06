import axios from "axios";
import apiUrl from '../baseUrl';

export const serviceLogin = (payload) => axios.post(`${apiUrl}/login`, payload);