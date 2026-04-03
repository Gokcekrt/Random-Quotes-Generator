import { JSX } from "react/jsx-dev-runtime";
import HomeClient from "app/HomeClient";
import { getQuotes, seedQuotes } from "app/services/quotes";

export default async function Home(): Promise<JSX.Element> {
  const quotesFromDb = await getQuotes();
  return <HomeClient quotes={quotesFromDb} />;
}
