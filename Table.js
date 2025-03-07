import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Typography,
  Button,
} from "@mui/material";

// Styles
const paperStyle = {
  background: "rgba(255, 255, 255, 0.3)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  overflowX: "auto",
};

const headerStyle = {
  color: "#1E3A8A",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "1px",
  textShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
};

const tableHeaderRow = {
  background: "linear-gradient(135deg, #6B7280, #1F2937)",
  color: "#fff",
};

const tableRowStyle = {
  background: "rgba(255, 255, 255, 0.25)",
  backdropFilter: "blur(10px)",
  transition: "0.3s ease-in-out",
};

const textCellStyle = { color: "#111827", fontWeight: "500" };

const editButtonStyle = {
  background: "linear-gradient(135deg, #2563EB, #1E40AF)",
  color: "#fff",
  borderRadius: "8px",
  textTransform: "capitalize",
};

const deleteButtonStyle = {
  background: "linear-gradient(135deg, #DC2626, #B91C1C)",
  color: "#fff",
  borderRadius: "8px",
  textTransform: "capitalize",
};

const EmployeeTable = ({ entries, editEntry, removeEntry }) => {
  return (
    <Paper elevation={3} style={paperStyle}>
      <Typography variant="h5" gutterBottom align="center" style={headerStyle}>
        Railway Employee Records
      </Typography>

      <Table>
        <TableHead>
          <TableRow style={tableHeaderRow}>
            {["Name", "Email", "Employee ID", "Department", "Years of Service", "Edit", "Delete"].map(
              (text) => (
                <TableCell key={text} style={{ color: "#fff", fontWeight: "600" }}>
                  {text}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {entries.map((item) => (
            <TableRow key={item.id} style={tableRowStyle} hover>
              <TableCell style={textCellStyle}>{item.name}</TableCell>
              <TableCell style={textCellStyle}>{item.email}</TableCell>
              <TableCell style={textCellStyle}>{item.employeeId}</TableCell>
              <TableCell style={textCellStyle}>{item.department}</TableCell>
              <TableCell style={textCellStyle}>{item.yearsOfService}</TableCell>
              <TableCell>
                <Button variant="contained" style={editButtonStyle} onClick={() => editEntry(item)}>
                  Edit
                </Button>
              </TableCell>
              <TableCell>
                <Button variant="contained" style={deleteButtonStyle} onClick={() => removeEntry(item.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default EmployeeTable;
