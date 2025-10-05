import React, { useContext } from "react";
import { TransactionContext } from "../TransactionProvider";
import { useNavigate } from "react-router-dom";

const TransactionList = ({ styles }) => {
  const { transactionFormData } = useContext(TransactionContext);
  const navigate = useNavigate();

  return (
    <>
      {transactionFormData.length ? (
        <div className={styles.transListContainer}>
          <table className={styles.transactionTable}>
            <thead>
              <tr>
                <th>Transaction Name</th>
                <th>Category</th>
                <th>Transaction Type</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactionFormData.map((transactionData, index) => (
                <tr key={index}>
                  <td>{transactionData.transactionName}</td>
                  <td>{transactionData.categoryType}</td>
                  <td>{transactionData.transactionType}</td>
                  <td>
                    &#8377;
                    {Number(transactionData.transactionAmount).toLocaleString()}
                  </td>
                  <td>{transactionData.transactionDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={() => navigate("/add-transaction")}
            className={styles.addTransBtn}
          >
            Add New
          </button>
        </div>
      ) : (
        <div
          style={{
            width: "400px",
            margin: "0 auto",
            marginTop: "80px",
            textAlign: "center",
            lineHeight: "1.8",
            padding: "40px",
            boxShadow: "1px 1px 30px rgba(0,0,0,.1)",
          }}
        >
          <p className={styles.noTransHeading}>No transaction yet</p>
          <button
            onClick={() => navigate("/add-transaction")}
            className={styles.addTransBtn}
          >
            Add New
          </button>
        </div>
      )}
    </>
  );
};

export default TransactionList;
