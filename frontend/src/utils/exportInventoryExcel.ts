import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import type { Medicine } from "../types/medicine";

export const exportInventoryExcel = (
  medicines: Medicine[]
) => {

  const data = medicines.map(
    (medicine) => ({
      Medicine: medicine.name,
      Company: medicine.company,
      Category: medicine.category,
      Stock: medicine.stock,
      PurchasePrice:
        medicine.purchasePrice,
      SellingPrice:
        medicine.sellingPrice,
      Expiry:
        medicine.expiry,
    })
  );

  const worksheet =
    XLSX.utils.json_to_sheet(data);

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Inventory"
  );

  const excelBuffer =
    XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

  const fileData =
    new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

  saveAs(
    fileData,
    "Inventory_Report.xlsx"
  );
};