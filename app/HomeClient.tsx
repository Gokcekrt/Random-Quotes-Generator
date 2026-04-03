"use client";

import { Card } from "@/components/Card";
import { Title } from "@/components/Title";
import { Body2 } from "@/components/Body2";
import { Button } from "@/components/Button";
import { useQuotes, useQuotesDispatch } from "@/app/QuotesProvider"; //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
import { JSX } from "react/jsx-dev-runtime";
import { Quote } from "@/app/types/quotes";
import { useUser } from "@auth0/nextjs-auth0/client";

import { deleteQuote, editQuote } from "./services/quotes";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { set } from "zod";

interface HomeClientProps {
  quotes: Quote[];
}

export default function Home({
  quotes: serverQuotes,
}: HomeClientProps): JSX.Element {
  const { currentQuoteIndex } = useQuotes(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const { handleNextQuote, handleCountLike } = useQuotesDispatch(); //contexti kullanmak istediğimiz yerde useContext hookunu kullanarak contexti çağırıyoruz
  const [isEditing, setIsEditing] = useState(false); //if it is true we will show the edit form, if it is false we will show the quote, we will set it to true when the user clicks the edit button, and we will set it to false when the user submits the edit form or cancels the edit form
  const [editForm, setEditForm] = useState({ quote: "", author: "" });
  const { user } = useUser();
  const router = useRouter();
  const quotes = serverQuotes;

  if (!quotes || quotes.length === 0) {
    return (
      <Card>
        <Title>No quotes available</Title>
        <Body2 align="center" className="text-gray-500">
          Please check back later for some motivational quotes!
        </Body2>
      </Card>
    );
  }
  const currentQuote = quotes[currentQuoteIndex];
  if (!currentQuote) {
    return <div>Loading...</div>;
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteQuote(id);
      alert("Quote deleted successfully!");
      router.refresh();
    } catch (err) {
      alert("Failed to delete quote. Please try again.");
    }
  };

  const startEditing = () => {
    setEditForm({ quote: currentQuote.quote, author: currentQuote.author });
    setIsEditing(true);
  };
  const handleEdit = async (id: string) => {
    try {
      await editQuote(id, editForm);
      alert("Quote edited successfully!");
      setIsEditing(false);
      router.refresh();
    } catch (err) {
      alert("Failed to edit quote. Please try again.");
    }
  };
  return (
    // JSX

    <Card>
      {isEditing ? (
        <div>
          <textarea
            className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700 min-h-[100]"
            value={editForm.quote}
            onChange={(e) =>
              setEditForm({ ...editForm, quote: e.target.value })
            }
          ></textarea>
          <input
            className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700"
            value={editForm.author}
            onChange={(e) =>
              setEditForm({ ...editForm, author: e.target.value })
            }
          />
          <div className="flex gap-2 justify-end">
            <Button
              variant="secondary"
              onClick={() => handleEdit(currentQuote._id)}
            >
              Save
            </Button>
            <Button variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <>
          <Title>{currentQuote.quote}</Title>
          <Body2
            align="right"
            style="italic"
            element="span"
            className="text-[#6366F1] p-4"
          >
            -{currentQuote.author}
          </Body2>
          {user && user.sub === currentQuote.userId && (
            <div className="flex  justify-between mt-4 gap-4">
              <div className="self-start rounded-2xl bg-[#F1F5F9] dark:bg-[#2B364E] flex gap-2 p-1">
                <Button variant="secondary" onClick={() => startEditing()}>
                  Edit
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => handleDelete(currentQuote._id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          )}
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
        </>
      )}
    </Card>
  );
}
