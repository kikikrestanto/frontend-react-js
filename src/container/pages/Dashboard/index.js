import React from "react";
import styled from "styled-components";
import Backdrop from "../../../assets/images/Backdrop.png";
import {
  Box,
  Button,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { pathnameCONFIG } from "../../../constant/pathnameCONFIG";
import { useListBarang } from "../../../hooks/useListBarang";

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

const Dashboard = () => {
  const { listData, success, setSuccess, btnDelete, navigate } =
    useListBarang();

  return (
    <Body>
      <Container>
        <TextStyle>Dashboard</TextStyle>

        <StyleButton>
          <Button
            style={{ backgroundColor: "red", color: "#fff" }}
            onClick={() => navigate(pathnameCONFIG.ADD)}
          >
            Add Data
          </Button>
        </StyleButton>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="right">Nomor</TableCell>
                <TableCell align="right">Nama Barang</TableCell>
                <TableCell align="right">Kategori</TableCell>
                <TableCell align="right">Harga</TableCell>
                <TableCell align="right">Tanggal</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {listData.map((row, index) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {index + 1}
                  </TableCell>
                  <TableCell align="right">{row.nama_barang}</TableCell>
                  <TableCell align="right">{row.kategori}</TableCell>
                  <TableCell align="right">{row.harga}</TableCell>
                  <TableCell align="right">{row.tanggal}</TableCell>
                  <TableCell
                    align="right"
                    style={{ display: "flex", gap: "20px" }}
                  >
                    <Button onClick={() => btnDelete(row.id)}>Delete</Button>
                    <Button
                      onClick={() =>
                        navigate(`${pathnameCONFIG.ROOT_URL_EDIT}/${row.id}`)
                      }
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      <Modal open={success} onClose={() => setSuccess(false)}>
        <Box sx={ModalStyles}>
          <p>Data Berhasil Dihapus</p>

          <Button
            onClick={() => {
              setSuccess(false);
            }}
          >
            OK
          </Button>
        </Box>
      </Modal>
    </Body>
  );
};

export default Dashboard;
