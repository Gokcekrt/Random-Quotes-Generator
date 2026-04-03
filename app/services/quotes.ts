"use server";


import { auth0 } from "../../lib/auth0";
import { Quote, NewQuoteInput } from "@/app/types/quotes";
import { getQuotesCollection } from "@/lib/mongo";
import { ObjectId } from "mongodb";


export async function createQuote(quote:NewQuoteInput):Promise<Quote> {
//user validation
const session = await auth0.getSession();
const user  = session?.user;

if(!user){
  throw new Error("Unauthorized");
}
//choosing database and collection
const col = await getQuotesCollection(); //we use same function that we wrote mongo.ts to get the collection

//document building
const now = new Date();
const doc = {...quote,likedBy:0,
createdAt:now,
updatedAt:now,
userId:user.sub, //this comes from auth0
};
//inserting the document
const result=await col.insertOne(doc);
return{...doc,
    _id: result.insertedId.toString(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  } as unknown as Quote;}



//we will use this function to get all the quotes from the database and display them on the homepage
export async function getQuotes():Promise<Quote[]>{
const col = await getQuotesCollection(); //we use same function that we wrote mongo.ts to get the collection


const quotes = await col.find({}).sort({ createdAt: -1 }).toArray();//dont need to filter the quotes, we want to get all of them, but we want to sort them by createdAt in descending order, so the newest quotes will be on top.
return quotes.map(doc=>({...doc, _id: doc._id.toString(),createdAt: doc.createdAt?.toString(),updatedAt: doc.updatedAt?.toString()})) as unknown as Quote[]; ; //_id comes from mongodb and we need to convert it to string
}

//for adding the quotes that we had before to the database, we will use this function, we will call this function in the page.tsx file, we will pass the quotes that we had before as an argument to this function, and this function will add them to the database
  
export async function seedQuotes(list:any[]){
  const col = await getQuotesCollection();
  const count = await col.countDocuments(); //how many documents we have in the collection, if we have more than 0 documents, we dont need to seed the quotes, because we already have some quotes in the database, if we have 0 documents, we need to seed the quotes
if(count === 0){
  console.log("database is empty. Seeding quotes...");
  const updatedQuotes = list.map((quote) => ({...quote, likedBy: 0, createdAt: new Date(), updatedAt: new Date(),userId:"seeded"}));
 await col.insertMany(updatedQuotes); //maked package for inserting many documents at once, we will use this function to insert all the quotes that we had before to the database at once, instead of inserting them one by one, which is more efficient.
  console.log("Quotes seeded successfully");
  return true;
}
return false;
}

export async function deleteQuote(quoteId: string) {
  const session = await auth0.getSession(); //if anyone logged in?
  const user = session?.user;
  if(!user) {
    throw new Error("User not authenticated");
  }
  const col=await getQuotesCollection();
  
  const quote = await col.findOne({ _id: new ObjectId(quoteId) });
  if (!quote) throw new Error("Quote not found");
if (quote?.userId !== user.sub) {
    throw new Error("You can only delete your own quotes.");
  }

  await col.deleteOne({ _id: new ObjectId(quoteId) });
  return { success: true };


}

export async function editQuote(quoteId: string, updatedQuote: NewQuoteInput) {
  const session = await auth0.getSession(); //if anyone logged in?
  const user = session?.user;
  if(!user) {
    throw new Error("User not authenticated");
  }
  const col=await getQuotesCollection();
  
  const quote = await col.findOne({ _id: new ObjectId(quoteId) });
  if (!quote) throw new Error("Quote not found");
if (quote?.userId !== user.sub) {
    throw new Error("You can only edit your own quotes.");
  }
  
  await col.updateOne({ _id: new ObjectId(quoteId) }, { $set: { ...updatedQuote, updatedAt: new Date() } });
  return { success: true };

} 
