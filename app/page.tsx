"use client";

import { Card } from "../components/Card";
import { Title } from "../components/Title";
import { Body2 } from "../components/Body2";
import { Button } from "../components/Button";
import { useQuotes, useQuotesDispatch } from "./QuotesProvider";
import { JSX } from "react/jsx-dev-runtime";

export default function Home(): JSX.Element {
  const { quotes, currentQuoteIndex } = useQuotes(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const { handleNextQuote, handleCountLike } = useQuotesDispatch(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const currentQuote = quotes[currentQuoteIndex];
  return (
    // JSX
    <main className="min-h-dvh flex flex-col items-center mt-12">
      <Card>
        <Title>{currentQuote.quote}</Title>
        <Body2
          align="right"
          style="italic"
          element="span"
          className="text-[#6366F1] p-4"
        >
          -{currentQuote.author}
        </Body2>
        <div className="flex  justify-between mt-4 gap-4">
          <div className="self-start rounded-2xl  bg-[#F1F5F9] dark:bg-[#2B364E]">
            <Button variant="ghost" onClick={handleCountLike}>
              ♥
            </Button>
            <span className="p-2">{currentQuote.likedBy}</span>
          </div>
          <div className="self-end">
            <Button
              variant="secondary"
              aria-label="Show next motivational quote"
              onClick={handleNextQuote}
            >
              Next quote
            </Button>
          </div>
        </div>
      </Card>
    </main>
  );
}
