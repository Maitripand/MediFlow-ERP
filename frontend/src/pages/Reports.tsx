import { useEffect, useState } from "react";
import type { Bill } from "../types/bill";
import type { Purchase } from "../types/purchase";
import {
  FaMoneyBillWave,
  FaShoppingCart,
  FaFileInvoice,
  FaChartLine,
} from "react-icons/fa";

function Reports() {
  const [bills, setBills] =
    useState<Bill[]>([]);

  const [purchases, setPurchases] =
    useState<Purchase[]>([]);

  useEffect(() => {
    const loadData = () => {
      const savedBills =
        localStorage.getItem("bills");

      if (savedBills) {
        setBills(
          JSON.parse(savedBills)
        );
      }

      const savedPurchases =
        localStorage.getItem(
          "purchases"
        );

      if (savedPurchases) {
        setPurchases(
          JSON.parse(
            savedPurchases
          )
        );
      }
    };

    loadData();

    const interval =
      setInterval(
        loadData,
        1000
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const totalSales =
    bills.reduce(
      (sum, bill) =>
        sum +
        bill.grandTotal,
      0
    );

  const totalPurchases =
    purchases.reduce(
      (
        sum,
        purchase
      ) =>
        sum +
        purchase.total,
      0
    );

  const medicines =
    JSON.parse(
      localStorage.getItem(
        "medicines"
      ) || "[]"
    );

  // Improved Profit Logic
  const soldMedicinesCost =
    bills.reduce(
      (
        total,
        bill
      ) => {
        const billCost =
          bill.items.reduce(
            (
              sum,
              item
            ) => {
              const medicine =
                medicines.find(
                  (
                    m: any
                  ) =>
                    m.name ===
                    item.medicineName
                );

              if (
                !medicine
              )
                return sum;

              return (
                sum +
                medicine.purchasePrice *
                  item.quantity
              );
            },
            0
          );

        return (
          total +
          billCost
        );
      },
      0
    );

  const totalProfit =
    totalSales -
    soldMedicinesCost;

  const profitPercentage =
    soldMedicinesCost > 0
      ? (
          (totalProfit /
            soldMedicinesCost) *
          100
        ).toFixed(2)
      : "0";

  const medicineSales:
    Record<
      string,
      number
    > = {};

  bills.forEach(
    (bill) => {
      bill.items.forEach(
        (item) => {
          medicineSales[
            item
              .medicineName
          ] =
            (
              medicineSales[
                item
                  .medicineName
              ] || 0
            ) +
            item.quantity;
        }
      );
    }
  );

  const topMedicines =
    Object.entries(
      medicineSales
    )
      .sort(
        (
          a,
          b
        ) =>
          b[1] -
          a[1]
      )
      .slice(0, 5);

  const cards = [
    {
      title:
        "Total Sales",
      value: `₹${totalSales}`,
      icon:
        <FaMoneyBillWave />,
    },
    {
      title:
        "Total Purchases",
      value: `₹${totalPurchases}`,
      icon:
        <FaShoppingCart />,
    },
    {
      title:
        "Profit",
      value: `₹${totalProfit}`,
      icon:
        <FaChartLine />,
    },
    {
      title:
        "Bills Generated",
      value:
        bills.length,
      icon:
        <FaFileInvoice />,
    },
    {
      title:
        "Profit %",
      value: `${profitPercentage}%`,
      icon:
        <FaChartLine />,
    },
  ];

  const handleDeleteBill =
    (
      id: number
    ) => {
      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this bill?"
        );

      if (
        !confirmDelete
      )
        return;

      const updatedBills =
        bills.filter(
          (
            bill
          ) =>
            bill.id !==
            id
        );

      setBills(
        updatedBills
      );

      localStorage.setItem(
        "bills",
        JSON.stringify(
          updatedBills
        )
      );
    };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Reports Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map(
          (
            card,
            index
          ) => (
            <div
              key={
                index
              }
              className="bg-white rounded-xl shadow p-6"
            >
              <div className="text-4xl text-blue-600">
                {
                  card.icon
                }
              </div>

              <h2 className="mt-4 text-gray-500">
                {
                  card.title
                }
              </h2>

              <p className="text-3xl font-bold mt-2">
                {
                  card.value
                }
              </p>
            </div>
          )
        )}
      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-4">
          Recent Bills
        </h2>

        {bills.length ===
        0 ? (
          <p>
            No bills
            generated.
          </p>
        ) : (
          <table className="w-full border">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">
                  Invoice
                </th>
                <th className="p-3">
                  Customer
                </th>
                <th className="p-3">
                  Amount
                </th>
                <th className="p-3">
                  Date
                </th>
                <th className="p-3">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {bills
                .slice()
                .reverse()
                .slice(
                  0,
                  5
                )
                .map(
                  (
                    bill
                  ) => (
                    <tr
                      key={
                        bill.id
                      }
                      className="border-b"
                    >
                      <td className="p-3">
                        {
                          bill.invoiceNo
                        }
                      </td>

                      <td className="p-3">
                        {
                          bill.customerName
                        }
                      </td>

                      <td className="p-3">
                        ₹
                        {
                          bill.grandTotal
                        }
                      </td>

                      <td className="p-3">
                        {
                          bill.date
                        }
                      </td>

                      <td className="p-3">
                        <button
                          onClick={() =>
                            handleDeleteBill(
                              bill.id
                            )
                          }
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                )}
            </tbody>
          </table>
        )}
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">
          Top Selling Medicines
        </h2>

        {topMedicines.length ===
        0 ? (
          <p>
            No sales data
            available.
          </p>
        ) : (
          <table className="w-full border">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-3">
                  Rank
                </th>
                <th className="p-3">
                  Medicine
                </th>
                <th className="p-3">
                  Quantity Sold
                </th>
              </tr>
            </thead>

            <tbody>
              {topMedicines.map(
                (
                  medicine,
                  index
                ) => (
                  <tr
                    key={
                      index
                    }
                    className="border-b"
                  >
                    <td className="p-3">
                      #
                      {index +
                        1}
                    </td>

                    <td className="p-3">
                      {
                        medicine[0]
                      }
                    </td>

                    <td className="p-3">
                      {
                        medicine[1]
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">
          Business Summary
        </h2>

        <div className="space-y-3">
          <p>
            Total Sales :
            ₹
            {
              totalSales
            }
          </p>

          <p>
            Total Purchases :
            ₹
            {
              totalPurchases
            }
          </p>

          <p
            className={
              totalProfit >=
              0
                ? "text-green-600 font-bold"
                : "text-red-600 font-bold"
            }
          >
            Net Profit :
            ₹
            {
              totalProfit
            }
          </p>

          <p>
            Profit Percentage :
            {
              profitPercentage
            }
            %
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
