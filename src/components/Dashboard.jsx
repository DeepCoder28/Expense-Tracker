import React, { useContext, useEffect } from "react";
import { TransactionContext } from "../TransactionProvider";
import TransactionList from "./TransactionList";
import styles from "../styles/Dashboard.module.css";

const Dashboard = () => {
  const {
    transactionFormData,
    totalExpense,
    totalIncome,
    totalIncomeHandler,
    totalExpenseHandler,
  } = useContext(TransactionContext);

  useEffect(() => {
    totalIncomeHandler(transactionFormData);
    totalExpenseHandler(transactionFormData);
  }, []);

  return (
    <>
      <div className={styles.dashboardContainer}>
        <div>
          <h2 style={{ fontWeight: 300, color: "#7d7d7dff" }}>TOTAL INCOME:</h2>
          <p style={{ fontWeight: 700, fontSize: "36px" }}>
            &#8377;
            {totalIncome && totalIncome.toLocaleString()}
          </p>
        </div>
        <div>
          <h2 style={{ fontWeight: 300, color: "#7d7d7dff" }}>
            TOTAL EXPENSE:
          </h2>
          <p style={{ fontWeight: 700, fontSize: "36px" }}>
            &#8377;
            {totalExpense && totalExpense.toLocaleString()}
          </p>
        </div>
        <div>
          <h2 style={{ fontWeight: 300, color: "#7d7d7dff" }}>
            TOTAL SAVINGS:
          </h2>
          <p style={{ fontWeight: 700, fontSize: "36px" }}>
            &#8377;{(totalIncome - totalExpense).toLocaleString()}
          </p>
        </div>
      </div>
      <TransactionList style styles={styles} />
    </>
  );
};

export default Dashboard;
