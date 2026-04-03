export type Quote = {
  _id?: string; 
  quote: string;
  author: string;
  likedBy?: number;
  userId?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export interface NewQuoteInput {
  author: string;
  quote: string;
  userId?: string;
}