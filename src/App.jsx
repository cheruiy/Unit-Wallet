import React, { useState } from "react";

export default function App() {
  const [screen, setScreen] = useState("home");

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return <Home />;
      case "contributions":
        return <Contributions />;
      case "merry":
        return <MerryGoRound />;
      case "loans":
        return <Loans />;
      case "loanStatus":
        return <LoanStatus />;
      case "savings":
        return <Savings />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app">
      {/* Top Header */}
      <div className="header">
        <div className="group-name">UNITY WALLET</div>
        <div className="nav-links">
          <button onClick={() => setScreen("home")}>Home</button>
          <button onClick={() => setScreen("loans")}>Loans</button>
          <button onClick={() => setScreen("contributions")}>Members</button>
          <button onClick={() => setScreen("savings")}>Reports</button>
        </div>
      </div>

      {/* Main Screen */}
      <div className="screen">{renderScreen()}</div>

      {/* Footer */}
      <footer className="footer">
        <p>Unity Wallet Group</p>
        <p>Contacts: Robert (0707 573 188), Rehema (0702 586 862)</p>
        <p>© 2026 All rights reserved</p>
      </footer>
    </div>
  );
}

/* Reusable Card */
function Card({ children }) {
  return <div className="card">{children}</div>;
}

/* Home Screen */
function Home() {
  return (
    <div>
      <p className="welcome-msg">
        👤 Welcome, Kirui! Track contributions, loans, and savings easily — just like other group finance apps.
      </p>

      <Card>
        <p>Total Group Savings as on February</p>
        <h2>Ksh 6,732</h2>
      </Card>

      <Card>
        <p>Next Contribution</p>
        <h2>6 April</h2>
      </Card>

      <div className="grid">
        <Card>Contributions</Card>
        <Card>Loans</Card>
        <Card>Merry-Go-Round</Card>
        <Card>Savings</Card>
        <Card>Reports</Card>
        <Card>Members</Card>
      </div>
    </div>
  );
}

/* Contributions */
function Contributions() {
  return (
    <div>
      <Card>
        <p>Monthly Contribution: Ksh 1,000</p>
        <p>Savings: Ksh 200</p>
        <p>Merry-Go-Round: Ksh 800</p>
      </Card>
      <Card>
        <p>Robert Kirui</p>
        <p>Victor Bor</p>
        <p>Tabitha Chepkorir</p>
        <p>Victor Bett</p>
        <p>Sharon Chemutai</p>
        <p>Rehema Cherono</p>
        <p>Collines Koech</p>
      </Card>
    </div>
  );
}

/* Merry-Go-Round */
function MerryGoRound() {
  return (
    <div>
      <Card>Monthly Payout: Ksh 8,000</Card>
      <Card>
        September - Robert<br />
        October - Bor<br />
        November - Tabitha<br />
        December - Victor<br />
        January - Sharon<br />
        February - Rehema
      </Card>
      <Card>Next Recipient: Collines</Card>
    </div>
  );
}

/* Loans with active form */
function Loans() {
  const [showForm, setShowForm] = React.useState(false);
  const [loanData, setLoanData] = React.useState({
    name: "",
    amount: "",
    repaymentPeriod: "1 Month",
  });

  const handleChange = (e) => {
    setLoanData({ ...loanData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Loan Applied!\nName: ${loanData.name}\nAmount: Ksh ${loanData.amount}\nRepayment: ${loanData.repaymentPeriod}`);
    setLoanData({ name: "", amount: "", repaymentPeriod: "1 Month" });
    setShowForm(false);
  };

  return (
    <div>
      <Card>
        Loan Limit: Ksh 500 – 2,500<br />
        Interest Rate: 10%<br />
        Repayment: 1 Month<br />
        Late Fee: Ksh 50/day
      </Card>

      <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Apply for Loan"}
      </button>

      {showForm && (
        <form className="loan-form" onSubmit={handleSubmit}>
          <label>
            Full Name:
            <input
              type="text"
              name="name"
              value={loanData.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Loan Amount (Ksh):
            <input
              type="number"
              name="amount"
              value={loanData.amount}
              min="500"
              max="2500"
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Repayment Period:
            <select
              name="repaymentPeriod"
              value={loanData.repaymentPeriod}
              onChange={handleChange}
            >
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
            </select>
          </label>
          <button type="submit" className="primary-btn">Submit Loan</button>
        </form>
      )}
    </div>
  );
}

/* Loan Status */
function LoanStatus() {
  return (
    <div>
      <Card>
        Loan Amount: Ksh 2,000<br />
        Interest: Ksh 200<br />
        Total Repayment: Ksh 2,200<br />
        Due Date: 10 April<br />
        Status: Active
      </Card>
    </div>
  );
}

/* Savings */
function Savings() {
  return (
    <div>
      <Card>
        September: 1,167<br />
        October: 1,113<br />
        November: 1,113<br />
        December: 1,113<br />
        January: 1,113<br />
        February: 1,113
      </Card>
      <Card>Total Savings: Ksh 6,732</Card>
    </div>
  );
}