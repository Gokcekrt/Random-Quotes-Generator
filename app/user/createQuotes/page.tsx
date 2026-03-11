"use client";

import { useQuotes } from "@/app/QuotesProvider";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Card } from "@/components/Card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useActionState } from "react";

import { addQuote } from "@/app/actions/newQuoteAction";
import { Quote } from "@/app/quotes";

export type NewQuoteFormState = {
  success: boolean;
  error?: any;
  data?: Partial<Quote>;
};

const initialFormState: NewQuoteFormState = {
  success: false,
};

export default function CreateQuotes() {
  const [state, dispatchAction, isPending] = useActionState<
    NewQuoteFormState,
    FormData
  >(addQuote, initialFormState);
  const { quotes } = useQuotes();
  const { user } = useUser();

  if (isPending) {
    return (
      <div className="w-full max-w-4xl px-4">
        <span>
          <Spinner data-icon="inline-start" />
          Saving quote...
        </span>
      </div>
    );
  }
  if (state.success) {
    return (
      <div className="w-full max-w-4xl px-4">
        <h2 className="text-2xl font-bold text-green-600">
          Quote added successfully!
        </h2>
      </div>
    );
  }
  return (
    <div className="w-full max-w-4xl px-4 ">
      <div className="flex justify-center">
        <Card className="p-10 shadow-2xl border-none  ">
          <form action={dispatchAction}>
            <FieldGroup>
              <FieldSet>
                <FieldLegend className="text-3xl font-black tracking-tighter text-indigo-600 dark:text-indigo-400">
                  Share your inspiration
                </FieldLegend>
                <FieldDescription className="text-lg text-slate-500 mt-2">
                  It's a simple form to create quotes, you can add more fields
                  as you need.
                </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="author-input">Author Name</FieldLabel>
                    <Input
                      id="author-input"
                      placeholder="Evil Rabbit"
                      required
                      type="text"
                      maxLength={50}
                      name="author"
                      aria-describedby="author-hint"
                      defaultValue={state.data?.author}
                    />
                    {state.error?.author && (
                      <FieldDescription>
                        {state.error?.author?.join(";")}
                      </FieldDescription>
                    )}
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="quote-textarea">Quote Text</FieldLabel>
                    <Textarea
                      id="quote-textarea"
                      placeholder="Add your quote here"
                      className="resize-none"
                      required
                      maxLength={300}
                      name="quote"
                      aria-describedby="quote-hint"
                      defaultValue={state.data?.quote}
                    />
                    {state.error?.author && (
                      <FieldDescription>
                        {state.error?.quote?.join(";")}
                      </FieldDescription>
                    )}
                  </Field>
                </FieldGroup>
              </FieldSet>
            </FieldGroup>
            <FieldSet className="mt-2">
              <Field orientation="horizontal">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => window.location.reload()}
                >
                  Clear
                </Button>
                <Button type="submit">Save Quote</Button>
              </Field>
            </FieldSet>
          </form>

          <div className="mt-2">
            <span className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
              {user?.name === user?.email ? user?.name : user?.email}
            </span>{" "}
            created quotes.
          </div>
        </Card>
      </div>
    </div>
  );
}
