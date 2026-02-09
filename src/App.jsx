import React, { useEffect, useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo.js";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState();  

  const currencyInfo = useCurrencyInfo(from);
  

  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <>
      <div className="h-screen bg-orange-200">
        <div className=" bg-[rgba(255,255,255,0.2)] p-4 w-fit rounded-md  absolute left-[50%] top-[40%] translate-[-50%]">
          <form action="" onSubmit={(e)=>{e.preventDefault();
            convert();
          }}>

            <InputBox label={"From"} amount={amount} currencyOptions={options} 
            onCurrencyChange={(amount)=>{
              setFrom(amount)
            }}
            onAmountChange={(amount)=>{
              setAmount(amount)
            }}
            selectCurrency={from} />
            <InputBox label="To" className="mt-2"  amount={convertedAmount} currencyOptions={options} 
            onCurrencyChange={(currency)=>{
              setTo(currency)
            }}
            selectCurrency={to}
            amountDisabled />
            <button className="bg-pink-700 px-2 py-1 w-full mt-3 text-white text-xl rounded-md cursor-pointer hover:bg-pink-600">
              Convert {from.toUpperCase()} To {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
