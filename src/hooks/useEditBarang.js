import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import moment from "moment";
import { serviceGetById, serviceUpdateData } from "../utils/api/barangService";

export const useEditBarang = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [wordingResponse, setWordingResponse] = useState("");

  const [formData, setFormData] = useState({
    namaBarang: "",
    kategori: "",
    harga: "",
    tanggal: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const convertDate = (date) => {
    if (!date) return "";
    return moment(date, "DD-MM-YYYY").format("YYYY-MM-DD");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const payload = {
      id,
      nama_barang: formData.namaBarang,
      kategori: formData.kategori,
      harga: formData.harga,
      tanggal: formData.tanggal,
    };

    try {
      const response = await serviceUpdateData(id, payload);

      if (response.status === 200) {
        setWordingResponse(response.data?.message);
        setSuccess(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchData = useCallback(async () => {
    try {
      const response = await serviceGetById(id);

      if (response.status === 200) {
        const data = response.data;

        setFormData({
          namaBarang: data.nama_barang,
          kategori: data.kategori,
          harga: data.harga,
          tanggal: convertDate(data.tanggal),
        });
      }
    } catch (error) {
      console.error(error);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    formData,
    success,
    wordingResponse,
    handleChange,
    handleSave,
    navigate,
    setSuccess
  };
};