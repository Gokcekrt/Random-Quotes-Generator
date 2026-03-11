"use server"

import {NewQuoteFormState} from "@/app/user/createQuotes/page";
import z from "zod";
import { Quote } from "@/app/quotes";

const NewQuoteSchema = z.object({
  author:z.string().trim().min(2,{message:"Author name must be at least 2 characters long."}).max(50),
  quote:z.string().trim().min(2,{message:"Quote text must be at least 2 characters long."}).max(300)
});

export async function addQuote(currentState:NewQuoteFormState, formData:FormData):Promise<NewQuoteFormState>{
  //DATA VALIDATION
console.log("Form data:", formData.get("author"));
console.log("Form data:", formData.get("quote"));
console.log("Current state:", currentState);


const rawData={
  author : formData.get("author") ?? "",
  quote : formData.get("quote") ?? "",
}



const result =NewQuoteSchema.safeParse(rawData);
console.log("Validation result:", result);

if(!result.success){
return{
  success:false,
 error:result.error.flatten().fieldErrors,
    data: {...rawData as Partial<Quote>},
}
}

  //IF EVERYTHING IS OK, STORE THE QUOTE IN THE DATABASE
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
      success:true,
    });},2000); 
   
  });
}