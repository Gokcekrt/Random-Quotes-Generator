"use client";

import { getRandomNumber } from "@/app/utils";
import { Card } from "@/components/Card";
import { Title } from "@/components/Title";
import { Body2 } from "@/components/Body2";
import { Button } from "@/components/Button";
import { useQuotes, useQuotesDispatch } from "@/app/QuotesProvider";
import { useInfo } from "@/app/UserProvider";

export default function Home() {
  const { quotes, currentQuoteIndex } = useQuotes(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const { setQuotes, setCurrentQuoteIndex } = useQuotesDispatch(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const { info, theme, toggleTheme } = useInfo();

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
    // JSX
    <main className="min-h-dvh flex flex-col items-center mt-12">
      <Card>
        <Title>{quotes[currentQuoteIndex].quote}</Title>
        <Body2
          align="right"
          style="italic"
          element="span"
          className="text-[#6366F1] p-4"
        >
          -{quotes[currentQuoteIndex].author}
        </Body2>
        <div className="flex  justify-between mt-4 gap-4">
          <div className="self-start rounded-2xl  bg-[#F1F5F9] dark:bg-[#2B364E]">
            <Button variant="ghost" onClick={handleCountLike}>
              ♥
            </Button>
            <span className="p-2">{quotes[currentQuoteIndex].likedBy}</span>
          </div>
          <div className="self-end">
            <Button variant="secondary" onClick={handleNextQuote}>
              Next quote {">"}
            </Button>
          </div>
        </div>
      </Card>
    </main>
  );
}
