import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serviceAdd } from "../utils/api/barangService";

export const useAddBarang = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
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

  const handleSave = async (e) => {
    e.preventDefault();

    const payload = {
      nama_barang: formData.namaBarang,
      kategori: formData.kategori,
      harga: formData.harga,
      tanggal: formData.tanggal,
    };

    try {
      const response = await serviceAdd(payload);
      const { status } = response;

      if (status === 200) {
        setSuccess(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return {
    formData,
    success,
    handleChange,
    handleSave,
    navigate,
    setSuccess
  };
};