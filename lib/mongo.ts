
enum Collections {quotes = "quotes"};





import { MongoClient,ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI || "";

// 1. Değişkeni dışarıda tanımlıyoruz ki her seferinde yeni bağlantı açmasın
let promise: Promise<MongoClient> | null = null;

async function getMongoClient(): Promise<MongoClient> {
  if (!promise) {
    // 2. URI'nin dolu olduğundan emin oluyoruz
    if (!uri) throw new Error("MONGODB_URI tanımlı değil!");

    promise = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
      // Kendi ağında olsan bile Windows/Node.js bazen IPv6 hatası verir. 
      // Bu satır ("family: 4") hayat kurtarır:
      family: 4, 
    }).connect();
  }
  
  // 3. BURASI ÇOK ÖNEMLİ: Artık "void" hatası almazsın
  return await promise;
}

export async function getQuotesCollection() {
  const connection = await getMongoClient();
  
  // Veritabanı adının Atlas'taki (Browse Collections kısmındaki) 
  // isimle %100 aynı olduğundan emin ol:
  const db = connection.db("quote-generator"); 
  return db.collection("quotes");
}