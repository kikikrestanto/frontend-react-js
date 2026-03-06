import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { serviceDelete, serviceListData } from "../utils/api/barangService";

export const useListBarang = () => {

    const navigate = useNavigate();
  const [listData, setListData] = useState([]);
  const [success, setSuccess] = useState(false);

  const getData = async () => {
    try {
      const payload = {};
      const response = await serviceListData(payload);
      const { status, data } = response;

      if (status === 200) {
        setListData(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const btnDelete = async (id) => {
    try {
        const response = await serviceDelete(id);
        const {status} = response;

        if (status === 200) {
        setListData((prevData) => prevData.filter((item) => item.id !== id));
        setSuccess(true)
      }
    } catch(error) {
        console.error(error)
    }
  }

    return {
        listData,
        success,
        setSuccess,
        btnDelete,
        navigate
    }
}