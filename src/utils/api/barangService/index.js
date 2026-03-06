import axios from "axios";
import apiUrl from "../baseUrl";

export const serviceListData = (payload) =>
  axios.post(`${apiUrl}/listBarang`, payload);

export const serviceAdd = (payload) => axios.post(`${apiUrl}/add`, payload);

export const serviceDelete = (payload) =>
  axios.post(`${apiUrl}/deleteBarang/${payload}`);

export const serviceGetById = (payload) =>
  axios.post(`${apiUrl}/getById/${payload}`);

export const serviceUpdateData = (id, payload) =>
  axios.post(`${apiUrl}/updateBarang/${id}`, payload);
