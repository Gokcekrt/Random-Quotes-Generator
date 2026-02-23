'use client';

import {quotes as initialQuotes} from "./quotes";
import { createContext,useState,useContext } from "react";
import { getRandomNumber } from "./utils";




const QuotesContext = createContext(null);
const QuotesDispatchContext= createContext(null);

export function QuotesProvider({children}) {
   const [quotes, setQuotes] = useState(initialQuotes);
   const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);


    function handleNextQuote() {
       const nextIndex = getRandomNumber(0, quotes.length - 1);
       if (nextIndex === currentQuoteIndex) {
         handleNextQuote();
       } else {
         setCurrentQuoteIndex(nextIndex);
       }
       
     }
   
     function handleCountLike() {
       const currentQuote = quotes[currentQuoteIndex];
       const updatedQuoteList = {
         ...currentQuote,
         likedBy: currentQuote.likedBy + 1,
       };
       setQuotes((prevQuotes) => {
         return prevQuotes.map((quoteObject) => {
           if (quoteObject.quote === currentQuote.quote) {
             return updatedQuoteList;
           } else {
             return quoteObject;
           }
         });
       });
     
     }
 
  return(
    <QuotesContext.Provider value={{quotes,currentQuoteIndex}}> 
      <QuotesDispatchContext.Provider value={{handleNextQuote,handleCountLike}}>
      {children}
      </QuotesDispatchContext.Provider>
    </QuotesContext.Provider>
  )
}

//custom hooks
export const useQuotes =()=>useContext(QuotesContext); //bu hooku kullanarak istediğimiz yerde quotes listesini çağırabiliriz
export const useQuotesDispatch =()=>useContext(QuotesDispatchContext); //bu hooku kullanarak istediğimiz yerde quotes listesini güncelleyebiliriz