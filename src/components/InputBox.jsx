import { useId } from "react";
import React from "react";

function InputBox({
  label,
  amount = 0,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "",
  amountDisabled = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId=useId();
  return (
    <div>
      <div className={`${className} w-100 h-20 bg-white rounded-md `}>
        <span className="ml-1 block">{label}</span>
        <div className="flex gap-10">
          <input id={amountInputId}
            type="text"
            className=" border-1 border-zinc-400 rounded-sm ml-2 w-60 indent-1.5 outline-0 focus-visible:border-zinc-700"
            disabled={amountDisabled}
            value={amount}
            onChange={(e) => {
              const value=e.target.value;
              onAmountChange && onAmountChange(value==="" ? "" : value);
            }}
          />
          <select
            className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer
           outline-0"
            value={selectCurrency}
            onChange={(e) => {
              onCurrencyChange && onCurrencyChange(e.target.value);
            }}
            disabled={currencyDisable}
          >

            {currencyOptions.map((currency)=>(
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}


          </select>
        </div>
      </div>
    </div>
  );
}

export default InputBox;
