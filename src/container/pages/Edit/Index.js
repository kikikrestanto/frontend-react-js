import React, { useCallback, useEffect, useState } from "react";
import moment from "moment";
import styled from "styled-components";
import Backdrop from "../../../assets/images/Backdrop.png";
import { Box, Button, FormLabel, Modal, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { pathnameCONFIG } from "../../../constant/pathnameCONFIG";
import {
  serviceGetById,
  serviceUpdateData,
} from "../../../utils/api/barangService";
import { useEditBarang } from "../../../hooks/useEditBarang";

const Body = styled("div")(() => ({
  backgroundImage: `url(${Backdrop})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflowY: "hidden",
  overflowX: "hidden",

  "@media (max-width: 480px)": {
    height: "100vh",
  },
}));

const Container = styled("div")(() => ({
  backgroundColor: "white",
  width: "50%",
  height: "85vh",
  borderRadius: "20px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",

  "@media (max-width: 768px)": {
    height: "95vh",
    width: "50%",
  },

  "@media (max-width: 480px)": {
    height: "80%",
    width: "80%",
  },
}));

const Space = styled("div")(({ space }) => ({
  height: space ?? "10px",
}));

const TextStyle = styled("div")(() => ({
  fontSize: "30px",
  fontWeight: "bold",
  marginBottom: "20px",
}));

const StyleButton = styled("div")(() => ({
  display: "flex",
  justifyContent: "end",
  width: "100%",
  marginRight: "20px",
}));

const ModalStyles = () => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "200px",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "12px",
  p: 6,
  flexDirection: "column",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "20px",
  textAlign: "center",
});

const Edit = () => {
  const {
    formData,
    success,
    wordingResponse,
    handleChange,
    handleSave,
    navigate,
    setSuccess,
  } = useEditBarang();

  return (
    <Body>
      <Container>
        <TextStyle>Edit Data</TextStyle>

        <StyleButton>
          <Button
            style={{ backgroundColor: "black", color: "#fff" }}
            onClick={() => navigate(pathnameCONFIG.DASHBOARD)}
          >
            Kembali
          </Button>
        </StyleButton>

        <FormLabel>Nama Barang</FormLabel>
        <TextField
          id="namaBarang"
          label="Masukkan Nama barang"
          variant="outlined"
          value={formData?.namaBarang}
          type="text"
          onChange={(e) => handleChange("namaBarang", e.target.value)}
        />
        <Space space="15px" />

        <FormLabel>Kategori</FormLabel>
        <TextField
          id="kategori"
          label="Masukkan Kategori"
          variant="outlined"
          type="text"
          value={formData?.kategori}
          onChange={(e) => handleChange("kategori", e.target.value)}
        />
        <Space space="15px" />

        <FormLabel>Harga</FormLabel>
        <TextField
          id="harga"
          label="Masukkan Harga"
          variant="outlined"
          type="number"
          value={formData?.harga}
          onChange={(e) => handleChange("harga", e.target.value)}
        />
        <Space space="15px" />

        <FormLabel>Tanggal</FormLabel>
        <TextField
          id="tanggal"
          variant="outlined"
          type="date"
          value={formData?.tanggal}
          onChange={(e) => handleChange("tanggal", e.target.value)}
        />
        <Space space="15px" />

        <Button
          style={{ backgroundColor: "#666666", border: "none", color: "#fff" }}
          onClick={handleSave}
        >
          Save
        </Button>
      </Container>

      <Modal open={success} onClose={() => setSuccess(false)}>
        <Box sx={ModalStyles}>
          <p>{wordingResponse}</p>

          <Button
            onClick={() => {
              setSuccess(false);
              navigate(pathnameCONFIG.DASHBOARD);
            }}
          >
            OK
          </Button>
        </Box>
      </Modal>
    </Body>
  );
};

export default Edit;
