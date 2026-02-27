"use client";

import { Card } from "../../../components/Card";
import { Title } from "../../../components/Title";
import { Body2 } from "../../../components/Body2";
import { useQuotes } from "../../QuotesProvider"; //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz

import { useUser } from "@auth0/nextjs-auth0";

export default function UserLikedQuotes() {
  const { quotes } = useQuotes(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const { user } = useUser();

  const likedQuotes = quotes.filter((quote) => quote.likedBy > 0); //likedBy değeri 0'dan büyük olan alıntıları filtreliyoruz

  return (
    <div className="min-h-dvh mt-16 text-center max-w-4xl mx-auto">
      <Title>Liked Quotes</Title>
      <div className="text-[#6366F1]">
        {user?.name === user?.email ? user?.name : user?.email}'s liked quotes
      </div>

      <div className="flex flex-col items-center mt-12 justify-center gap-4">
        {likedQuotes.length > 0 ? (
          likedQuotes.map((quoteObject) => (
            <Card key={quoteObject.quote}>
              <Title>{quoteObject.quote}</Title>
              <Body2
                align="right"
                style="italic"
                element="span"
                className="text-[#6366F1]"
              >
                by {quoteObject.author}
              </Body2>
            </Card>
          ))
        ) : (
          <Body2 element="p">
            {user?.name === user?.email ? user?.name : user?.email} haven't
            liked any quotes yet.
          </Body2>
        )}
      </div>
    </div>
  );
}
