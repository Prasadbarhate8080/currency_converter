import { useState,useEffect } from "react";

function useCurrencyInfo(currency) {
    const [data, setdata] = useState({})
    useEffect(()=>{
        fetch(`https://v6.exchangerate-api.com/v6/bc8aed45f332a46c32e0bd46/latest/${currency}`)
        .then((res)=>{ 

        return res.json()})
        .then((res)=>{
            console.log(res.conversion_rates);
             setdata(res.conversion_rates)})
    },[currency])
    return data;
}

export default useCurrencyInfo
