import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { QuotesProvider } from "@/app/QuotesProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuBar } from "@/components/TopNav";
import { getQuotes } from "@/app/services/quotes";

import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import { UserProvider } from "@/app/UserProvider";
import { auth0 } from "@/lib/auth0";
import LoginButton from "@/components/LoginButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Random Quotes App",
  description: "Motivational quotes for every day.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth0.getSession(); //Bu fonksiyon, kullanıcının tarayıcısındaki çerezleri (cookies) kontrol ederek sunucu üzerinde kimliğini doğrular.
  const user = session?.user;
  const mongoQuotes = user ? await getQuotes() : []; //Eğer kullanıcı doğrulanmışsa, getQuotes fonksiyonu çağrılarak MongoDB'den alıntılar çekilir. Eğer kullanıcı doğrulanmamışsa, mongoQuotes boş bir dizi olarak atanır.
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Auth0Provider>
          <UserProvider>
            <Navbar />
            {user ? (
              <>
                <MenuBar />
                <main className="min-h-dvh flex flex-col items-center mt-12 ">
                  <QuotesProvider initialQuotes={mongoQuotes}>
                    {children}
                  </QuotesProvider>
                </main>
              </>
            ) : (
              <main className=" w-full min-h-dvh flex flex-col items-center justify-center px-4">
                <div className="w-full max-w-md flex flex-col items-center">
                  <div className="gap-4 text-center p-4 mb-4 uppercase font-bold">
                    <h1 className="text-6xl font-black text-indigo-600">
                      Welcome!
                    </h1>
                    <p className="text-xl text-gray-500">
                      Please log in to continue.
                    </p>
                  </div>
                  <LoginButton />
                </div>
              </main>
            )}

            <Footer />
          </UserProvider>
        </Auth0Provider>
      </body>
    </html>
  );
}
