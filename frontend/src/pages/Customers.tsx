import { useEffect, useState } from "react";
import type { Bill } from "../types/bill";

interface Customer {
  name: string;
  phone: string;
  totalBills: number;
  totalAmount: number;
  lastPurchase: string;
}

function Customers() {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [search, setSearch] =
    useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);
  useEffect(() => {
    const savedBills =
      localStorage.getItem("bills");

    if (savedBills) {
      const parsedBills: Bill[] =
        JSON.parse(savedBills);

      const customerMap: Record<
        string,
        Customer
      > = {};

      parsedBills.forEach(
        (bill: Bill) => {
          const phone =
            bill.customerPhone;

          if (
            !customerMap[phone]
          ) {
            customerMap[
              phone
            ] = {
              name:
                bill.customerName,
              phone:
                bill.customerPhone,
              totalBills: 0,
              totalAmount: 0,
              lastPurchase:
                bill.date,
            };
          }

          customerMap[
            phone
          ].totalBills += 1;

          customerMap[
            phone
          ].totalAmount +=
            bill.grandTotal;

          customerMap[
            phone
          ].lastPurchase =
            bill.date;
        }
      );

      setCustomers(
        Object.values(
          customerMap
        )
      );
    }
  }, []);

  const filteredCustomers =
    customers.filter(
      (customer) =>
        customer.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        customer.phone.includes(
          search
        )
    );
  const customerBills =
    selectedCustomer
      ? JSON.parse(
        localStorage.getItem(
          "bills"
        ) || "[]"
      ).filter(
        (bill: Bill) =>
          bill.customerPhone ===
          selectedCustomer.phone
      )
      : [];

  return (
    <div className="space-y-6">


      <h1 className="text-3xl font-bold">
        Customer Management System
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="border p-3 rounded-lg w-full mb-4"
        />

        <p className="text-gray-600 mb-4">
          Total Customers :
          {" "}
          {
            filteredCustomers.length
          }
        </p>

        {filteredCustomers.length ===
          0 ? (
          <p>
            No customers found.
          </p>
        ) : (
          <table className="w-full border">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">
                  Customer
                </th>

                <th className="p-3">
                  Phone
                </th>

                <th className="p-3">
                  Total Bills
                </th>

                <th className="p-3">
                  Total Purchase
                </th>

                <th className="p-3">
                  Last Purchase
                </th>
              </tr>

            </thead>

            <tbody>

              {filteredCustomers.map(
                (
                  customer,
                  index
                ) => (
                  <tr
                    key={index}
                    onClick={() =>
                      setSelectedCustomer(customer)
                    }
                    className="border-b hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="p-3">
                      {
                        customer.name
                      }
                    </td>

                    <td className="p-3">
                      {
                        customer.phone
                      }
                    </td>

                    <td className="p-3 text-center">
                      {
                        customer.totalBills
                      }
                    </td>

                    <td className="p-3">
                      ₹
                      {
                        customer.totalAmount
                      }
                    </td>

                    <td className="p-3">
                      {
                        customer.lastPurchase
                      }
                    </td>
                  </tr>
                )
              )}

            </tbody>

          </table>
        )}

      </div>
      {selectedCustomer && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

          <div className="bg-white rounded-xl p-6 w-[700px] max-h-[80vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Customer Details
              </h2>

              <button
                onClick={() =>
                  setSelectedCustomer(
                    null
                  )
                }
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Close
              </button>

            </div>

            <div className="space-y-2">

              <p>
                <strong>Name:</strong>
                {" "}
                {
                  selectedCustomer.name
                }
              </p>

              <p>
                <strong>Phone:</strong>
                {" "}
                {
                  selectedCustomer.phone
                }
              </p>

              <p>
                <strong>Total Bills:</strong>
                {" "}
                {
                  selectedCustomer.totalBills
                }
              </p>

              <p>
                <strong>Total Purchase:</strong>
                {" "}
                ₹
                {
                  selectedCustomer.totalAmount
                }
              </p>

            </div>

            <h3 className="text-xl font-bold mt-6 mb-4">
              Purchase History
            </h3>

            {customerBills.length ===
              0 ? (
              <p>
                No previous bills.
              </p>
            ) : (
              <table className="w-full border">

                <thead className="bg-blue-600 text-white">

                  <tr>
                    <th className="p-3">
                      Invoice
                    </th>

                    <th className="p-3">
                      Date
                    </th>

                    <th className="p-3">
                      Amount
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {customerBills.map(
                    (
                      bill: Bill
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
                            bill.date
                          }
                        </td>

                        <td className="p-3">
                          ₹
                          {
                            bill.grandTotal
                          }
                        </td>
                      </tr>
                    )
                  )}

                </tbody>

              </table>
            )}

          </div>

        </div>

      )}
    </div>
  );
}

export default Customers;