"use client";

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
import { NewQuoteInput } from "@/app/types/quotes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NewQuoteSchema } from "@/app/schemas/page";

export type NewQuoteFormState = {
  success: boolean;
  error?: QuoteError;
  data?: Partial<NewQuoteInput>;
  message?: string;
};

export type QuoteError = {
  author?: string[];
  quote?: string[];
};

const initialFormState: NewQuoteFormState = {
  success: false,
};

export default function CreateQuotePage() {
  const [state, dispatchAction, isPending] = useActionState<
    NewQuoteFormState,
    FormData
  >(addQuote, initialFormState);

  const { user } = useUser();

  const {
    register,
    formState: { errors: ClientFormErrors, isValid: isFormValid },
  } = useForm<NewQuoteInput>({
    mode: "onChange",
    resolver: zodResolver(NewQuoteSchema),
  });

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
        <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">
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
                <FieldLegend variant="heading">
                  {" "}
                  Share your inspiration
                </FieldLegend>
                <FieldDescription variant="default">
                  It's a simple form to create quotes, you can add more fields
                  as you need.
                </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="author-input">Author Name</FieldLabel>
                    <Input
                      id="author-input"
                      aria-describedby="author-error"
                      defaultValue={state.data?.author}
                      {...register("author", {
                        required: "Author input is required",
                        maxLength: {
                          value: 50,
                          message:
                            "Author name must be less than 50 characters",
                        },
                        minLength: {
                          value: 2,
                          message:
                            "Author name must be at least 2 characters long",
                        },
                      })}
                    />
                    {ClientFormErrors?.author ? (
                      <FieldDescription id="author-error" variant="error">
                        {ClientFormErrors.author.message}
                      </FieldDescription>
                    ) : state.error?.author ? (
                      <FieldDescription id="author-error" variant="error">
                        {state.error.author.join("; ")}
                      </FieldDescription>
                    ) : null}
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="quote-textarea">Quote Text</FieldLabel>
                    <Textarea
                      id="quote-textarea"
                      aria-describedby="quote-error"
                      defaultValue={state.data?.quote}
                      {...register("quote", {
                        required: "Quote input is required",
                        maxLength: {
                          value: 300,
                          message: "Quote must be less than 300 characters",
                        },
                        minLength: {
                          value: 2,
                          message: "Quote must be at least 2 characters long",
                        },
                      })}
                    />
                    {ClientFormErrors?.quote ? (
                      <FieldDescription id="quote-error" variant="error">
                        {ClientFormErrors.quote.message}
                      </FieldDescription>
                    ) : state.error?.quote ? (
                      <FieldDescription id="quote-error" variant="error">
                        {state.error.quote.join("; ")}
                      </FieldDescription>
                    ) : null}
                  </Field>
                </FieldGroup>
              </FieldSet>
            </FieldGroup>
            <FieldSet className="mt-2">
              <Field orientation="horizontal">
                <Button variant="outline" type="reset">
                  Clear
                </Button>
                <Button disabled={!isFormValid} type="submit">
                  Save Quote
                </Button>
              </Field>
            </FieldSet>
          </form>

          <div className="mt-2">
            <span className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
              {user?.name === user?.email ? user?.name : user?.email}
            </span>{" "}
            creating quotes.
          </div>
        </Card>
      </div>
    </div>
  );
}
