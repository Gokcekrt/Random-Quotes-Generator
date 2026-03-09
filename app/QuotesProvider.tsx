"use client";

import { quotes as initialQuotes } from "@/app/quotes";
import { createContext, useState, useContext } from "react";
import { getRandomNumber } from "@/app/utils";

interface Quote {
  quote: string;
  author: string;
  likedBy: number;
}

interface QuotesProviderProps {
  children: React.ReactNode;
}

interface QuotesContextType {
  quotes: Quote[];
  currentQuoteIndex: number;
}

interface QuotesDispatchContextType {
  handleNextQuote: () => void;
  handleCountLike: () => void;
}
const QuotesContext = createContext<QuotesContextType | null>(null); //quotes listesini içinde değişenlerle beraber barındıracak context -ilk başta null olarak başlatıyoruz çünkü başlangıçta herhangi bir değere sahip değiliz
const QuotesDispatchContext = createContext<QuotesDispatchContextType | null>(
  null,
);

//custom hooklar oluşturuyoruz ki bu hooklar sayesinde contexti kullanmak istediğimizde daha kolay erişebilelim ve aynı zamanda contexti kullanırken oluşabilecek hataları önleyelim. Eğer contexti kullanmak istediğimizde context null ise yani QuotesProvider ile sarmalanmamış bir componentte kullanmaya çalışırsak hata fırlatacağız.
export const useQuotes = () => {
  const context = useContext(QuotesContext);
  if (context === null) {
    throw new Error("useQuotes must be used within a QuotesProvider");
  }
  return context;
};

export const useQuotesDispatch = () => {
  const context = useContext(QuotesDispatchContext);
  if (context === null) {
    throw new Error("useQuotesDispatch must be used within a QuotesProvider");
  }
  return context;
};

export function QuotesProvider({ children }: QuotesProviderProps) {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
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

  return (
    <QuotesContext.Provider
      value={{ quotes, currentQuoteIndex } as QuotesContextType}
    >
      <QuotesDispatchContext.Provider
        value={
          { handleNextQuote, handleCountLike } as QuotesDispatchContextType
        }
      >
        {children}
      </QuotesDispatchContext.Provider>
    </QuotesContext.Provider>
  );
}
