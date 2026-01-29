"use client";

import { quotes } from "./quotes";
import { useState } from "react";
import { getRandomNumber } from "@/app/utils";
import { Card } from "@/components/Card";
import { Title } from "@/components/Title";
import { Body2 } from "@/components/Body2";
import { Button } from "@/components/Button";

export default function Home() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(2); //hook function old.için export defaultun en başına yazdık
  const [likeCount, setLikeCount] = useState(quotes);

  function handleNextQuote() {
    const nextIndex = getRandomNumber(0, quotes.length - 1);
    if (nextIndex === currentQuoteIndex) {
      handleNextQuote();
    } else {
      setCurrentQuoteIndex(nextIndex);
    }
  }

  function handleCountLike() {
    console.log("Güncel likeCount değeri:", likeCount); // test
    const updatedQuoteList = likeCount.map((item, index) => {
      //likecount bana indexli arrayi veriyor object arrayi gibi
      if (index === currentQuoteIndex) {
        return {
          ...item, //değişmeyen iki key value burda kalacak
          likedBy: item.likedBy + 1,
        };
      } else {
        return item;
      }
    });
    setLikeCount(updatedQuoteList);
  }

  return (
    // JSX
    <main className="min-h-dvh flex items-center justify-center">
      <Card>
        <Title>{quotes[currentQuoteIndex].quote}</Title>
        <Body2 align="right" style="italic" element="span">
          by {quotes[currentQuoteIndex].author}
        </Body2>
        <div className="flex  justify-between mt-4 gap-4">
          <div className="self-start">
            <Button variant="like" onClick={handleCountLike}>
              ♥
            </Button>
            <span className="p-2">{likeCount[currentQuoteIndex].likedBy}</span>
          </div>
          <div className="self-end">
            <Button variant="secondary" onClick={handleNextQuote}>
              Next quote
            </Button>
          </div>
        </div>
      </Card>
    </main>
  );
}
