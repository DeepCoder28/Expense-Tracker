import { createContext, useState } from "react";

export const TransactionContext = createContext();

const TransactionProvider = ({ children }) => {
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpenses] = useState(0);
  const [categoryType, setCategoryType] = useState();
  const [transactionType, setTransactionType] = useState();
  const [transactionName, setTransactionName] = useState("");
  const [transactionAmount, setTransactionAmount] = useState(0.0);
  const [transactionDate, setTransactionDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [transactionFormData, settransactionFormData] = useState([]);

  const totalIncomeHandler = () => {
    if (transactionFormData.length) {
      const totalIncomeData = transactionFormData.map(
        (transaction) =>
          transaction.transactionType === "credit" &&
          Number(transaction.transactionAmount)
      );

      setTotalIncome(
        totalIncomeData.reduce((total, currItem) => total + currItem),
        0
      );
    }
  };

  const totalExpenseHandler = () => {
    if (transactionFormData.length) {
      const totalExpenseData = transactionFormData.map(
        (transaction) =>
          transaction.transactionType === "debit" &&
          Number(transaction.transactionAmount)
      );

      setTotalExpenses(
        totalExpenseData.reduce((total, currItem) => total + currItem),
        0
      );
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        totalIncome,
        totalExpense,
        categoryType,
        transactionType,
        transactionName,
        transactionAmount,
        transactionDate,
        transactionFormData,
        setCategoryType,
        setTransactionType,
        setTransactionName,
        setTransactionAmount,
        setTransactionDate,
        settransactionFormData,
        setTotalIncome,
        setTotalExpenses,
        totalIncomeHandler,
        totalExpenseHandler,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionProvider;
