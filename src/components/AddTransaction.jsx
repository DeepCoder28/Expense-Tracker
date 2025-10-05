import React, { useContext } from "react";
import styles from "../styles/AddTransaction.module.css";
import { TransactionContext } from "../TransactionProvider";
import { useNavigate } from "react-router-dom";

const AddTransaction = () => {
  const {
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
  } = useContext(TransactionContext);

  const navigate = useNavigate();

  const transactionFormHandler = (e) => {
    e.preventDefault();

    if (!categoryType) {
      console.log("Please select transaction category.");
    } else if (!transactionType) {
      console.log("Please select transaction type.");
    } else if (!transactionName) {
      console.log("Please select transaction name.");
    } else if (!transactionAmount || transactionAmount === 0) {
      console.log("Please select transaction amount.");
    } else if (transactionAmount < 0) {
      console.log("Please enter positive amount");
    } else if (!transactionDate) {
      console.log("Please select transaction date.");
    } else {
      settransactionFormData([
        ...transactionFormData,
        {
          categoryType: categoryType,
          transactionType: transactionType,
          transactionName: transactionName,
          transactionAmount: transactionAmount,
          transactionDate: transactionDate,
        },
      ]);

      navigate("/");
    }
  };

  return (
    <div className={styles.transactionWrapper}>
      <h1>Add Transaction</h1>
      <form action="" onSubmit={transactionFormHandler}>
        <div className="category-type">
          <label htmlFor="category-type">Category Type: </label>
          <select
            id="category-type"
            value={categoryType}
            name="category-type"
            onChange={(e) => setCategoryType(e.target.value)}
          >
            <option value="">Select Category Type</option>
            <option value="income">Income</option>
            <option value="food">Food</option>
            <option value="grocery">Grocery</option>
            <option value="home-appliances">Home Appliances</option>
            <option value="rend">Rent</option>
            <option value="Vehicle-expenses">Vehicle Expenses</option>
          </select>
        </div>
        <div className="type">
          <label htmlFor="type">Transaction Type: </label>
          <select
            id="type"
            value={transactionType}
            onChange={(e) => setTransactionType(e.target.value)}
            name="transaction-type"
          >
            <option value="">Transaction Type</option>
            <option value="debit">Debit</option>
            <option value="credit">Credit</option>
          </select>
        </div>
        <div className="name">
          <label htmlFor="name">Transaction Name: </label>
          <input
            type="text"
            value={transactionName}
            onChange={(e) => setTransactionName(e.target.value)}
            placeholder="Enter Transaction Name"
          />
        </div>
        <div className="amount">
          <label htmlFor="amount">Amount: (In Rs)</label>
          <input
            type="number"
            value={transactionAmount}
            onChange={(e) => setTransactionAmount(e.target.value)}
            placeholder="Enter Amount"
          />
        </div>
        <div className="date">
          <label htmlFor="date">Date: </label>
          <input
            type="date"
            value={transactionDate}
            onChange={(e) => setTransactionDate(e.target.value)}
            placeholder="Transaction name"
          />
        </div>
        <div className={styles.btnWrapper}>
          <button type="submit" className={styles.submitBtn}>
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
