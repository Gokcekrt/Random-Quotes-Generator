"use server"

import { createQuote } from "@/app/services/quotes";
import  {NewQuoteFormState} from "@/app/user/createQuotes/page";

import { Quote } from "@/app/types/quotes";
import { NewQuoteSchema } from "@/app/schemas/page";
import { getQuotesCollection } from "@/lib/mongo";
import { auth0 } from "@/lib/auth0";




export async function addQuote(currentState:NewQuoteFormState, formData:FormData):Promise<NewQuoteFormState>{
  //DATA VALIDATION



const rawData={
  author : formData.get("author") ?? "", //read the data which is named "author" from the form data, if it is not there, use an empty string as default value
  quote : formData.get("quote") ?? "",
}



const result =NewQuoteSchema.safeParse(rawData);


if(!result.success){
return{
  success:false,
 error:result.error.flatten().fieldErrors,
    data: {...rawData as Partial<Quote>},
}
}

  //IF EVERYTHING IS OK, STORE THE QUOTE IN THE DATABASE
const session = await auth0.getSession();
const user = session?.user;

if(!user){
  return{
    success:false,
    message:"You must be logged in to create a quote.",
    data:result.data,
  };
}


try{
await createQuote(result.data);
return{
  success:true,
  message:"Quote created successfully!",
  data:result.data,
}
}
catch(error){
  console.error("Error creating quote:", error);
  return{
    success:false,
    message:"An error occurred while creating the quote. Please try again later.",
    data:result.data,
}
}}