'use client';

import {quotes as initialQuotes} from "./quotes";
import { createContext,useState,useContext } from "react";



const QuotesContext = createContext(null);
const QuotesDispatchContext= createContext(null);

export function QuotesProvider({children}) {
   const [quotes, setQuotes] = useState(initialQuotes);
   const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
 
  return(
    <QuotesContext.Provider value={{quotes,currentQuoteIndex}}> 
      <QuotesDispatchContext.Provider value={{setQuotes,setCurrentQuoteIndex}}>
      {children}
      </QuotesDispatchContext.Provider>
    </QuotesContext.Provider>
  )
}

//custom hooks
export const useQuotes =()=>useContext(QuotesContext); //bu hooku kullanarak istediğimiz yerde quotes listesini çağırabiliriz
export const useQuotesDispatch =()=>useContext(QuotesDispatchContext); //bu hooku kullanarak istediğimiz yerde quotes listesini güncelleyebiliriz