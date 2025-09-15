import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <main className="bg-purple-50 min-h-[calc(100vh-4.25rem)] flex items-center">
      <section className="container mx-auto grid md:grid-cols-2 items-center gap-12 px-4">
        <div className="flex flex-col gap-6 text-center md:text-left items-center md:items-start">
          <h1
            className={`text-4xl md:text-5xl font-bold ${poppins.className} text-purple-800 leading-tight`}
          >
            The Best URL Shortener on the Market
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            We are here to provide a straightforward URL shortener. Most of the
            url shorteners will track you or ask you to give your details for
            login. We understand your needs and hence we have created this URL
            shortener.
          </p>

          <div className="flex gap-4 text-white mt-4">
            <Link href="/shorten">
              <button className="bg-purple-600 hover:bg-purple-700 transition-colors duration-300 cursor-pointer rounded-lg shadow-lg px-6 py-3 font-bold text-lg">
                Try Now
              </button>
            </Link>
            <a
              href="https://github.com/raviraj-01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 cursor-pointer rounded-lg shadow-lg px-6 py-3 font-bold text-lg">
                {" "}
                Github{" "}
              </button>
            </a>
          </div>
        </div>

        <div className="relative h-64 md:h-96">
          <Image
            className="mix-blend-darken object-contain"
            alt="A vector illustration showing people interacting with links and data"
            src={"/vector.jpg"}
            fill={true}
            priority
          />
        </div>
      </section>
    </main>
  );
}
