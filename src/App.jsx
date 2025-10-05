import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./styles/App.css";
import { NavLink, Outlet } from "react-router-dom";
import TransactionProvider from "./TransactionProvider";

function App() {
  return (
    <>
      <nav className="nav-wrapper">
        <p>Expense Tracker</p>
        <ul>
          <li>
            <NavLink to="/">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="add-transaction">Add Transactions</NavLink>
          </li>
        </ul>
      </nav>
      <TransactionProvider>
        <Outlet />
      </TransactionProvider>
    </>
  );
}

export default App;
