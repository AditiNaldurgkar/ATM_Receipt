import { useState } from "react";
import "./atm.css";
import toast, { Toaster } from "react-hot-toast";      
import bankimg from "./img2.png"

function ATM() {
  const [balance, setBalance] = useState(1000);
  const [amountWithdrawn, setAmountWithdrawn] = useState(0);
  const [dateTime] = useState(new Date());

  const [accountNumber, setAccountNumber] = useState("");
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isvisible, setIsVisible] = useState(false);
    const [oldAmountWithdrawn, setOldAmountWithdrawn] = useState(0);


  const VALID_ACCOUNT = "122";
  const VALID_PIN = "1234";

  const handleLogin = () => {
    if (accountNumber !== VALID_ACCOUNT) {
      toast.error("Invalid Account Number");
      
      return;
    }

    if (pin !== VALID_PIN) {
    
      toast.error("Invalid PIN");
      return;
    }

    setIsAuthenticated(true);
  };
  const printReceipt = () => {
  const printContent = document.getElementById("receipt").innerHTML;
  const originalContent = document.body.innerHTML;

  document.body.innerHTML = printContent;
  window.print();
  document.body.innerHTML = originalContent;
  window.location.reload(); 
};


  const handleWithdraw = () => {
    if (amountWithdrawn > balance) {
      alert("Insufficient balance");
    } else {
      setBalance(balance - amountWithdrawn);
      setAmountWithdrawn(0);
      setIsVisible(true);
      setOldAmountWithdrawn(amountWithdrawn);
      toast.success("Withdrawal Successful!");
      
    }
  };
const sendEmail = () => {
  const subject = "ATM Withdrawal Alert";
  const body = `
Dear Customer,

₹${oldAmountWithdrawn} withdrawn successfully.

Date: ${dateTime.toLocaleDateString()}
Time: ${dateTime.toLocaleTimeString()}
Available Balance: ₹${balance}

AN Bank
  `;
const gmailUrl =
  `https://mail.google.com/mail/?view=cm&fs=1` +
  `&to=customer@demo.com` +
  `&su=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;

window.open(gmailUrl, "_blank");
toast.success("Gmail opened!");

};

  return ((
    <div className="loginbox">
       <Toaster position="top-center" />
      <img src={bankimg} className="logo" alt="Bank Logo" />
      {!isAuthenticated ? (
        <div className="input">
          <h2>ATM Login</h2>

          <label>Account Number:</label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
          />

          <br />

          <label>PIN:</label>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <br />
          <button className="btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      ) : (
       
        <>
         <Toaster position="top-center" />
          <div className="input">
            <label>Enter amount to withdraw: </label>
            <input
              
              value={amountWithdrawn}
              onChange={(e) =>
                setAmountWithdrawn(Number(e.target.value))

              }
            />
            <br />
            <button className="btn" onClick={handleWithdraw}>
              Withdraw
            </button>
          </div>
          
          {isvisible && (
            <div className="main-div"> <div className="container" id="receipt">
  <h1 className="head">Welcome to AN Bank</h1>
  <h2>ATM Receipt</h2>

  <hr className="dashed" />

  <p>Date: {dateTime.toLocaleDateString()}</p>
  <p>Time: {dateTime.toLocaleTimeString()}</p>
  <p>Account Number: XXXX-XXXX-XXXX-1234</p>

  <hr className="dashed" />

  <p>Transaction Type: Withdrawal</p>
  <p>Initial Balance: ₹{balance + oldAmountWithdrawn}</p>
  <p>Amount Withdrawn: ₹{oldAmountWithdrawn}</p>
  <p>Available Balance: ₹{balance}</p>
<div className="printdiv"><button className="printbtn"onClick={printReceipt}>Print Receipt</button>
<button className="btn" onClick={sendEmail}>
  Email Receipt
</button>
</div></div>
 
  
</div>

)}

        </>
      )}
    </div>
  ));
}

export default ATM;
