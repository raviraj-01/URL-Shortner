"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setgenerated] = useState(false);

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      url: url,
      shorturl: shorturl,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
        seturl("");
        setshorturl("");
        console.log(result);
        alert(result.message);
      })
      .catch((error) => console.error(error));
  };

  // as we have only 2 input to make changes then we dont need to use handle changes we can do indiv also

  return (
    <div className="container mx-auto max-w-2xl bg-purple-50 my-12 p-8 rounded-xl shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold text-purple-800 mb-6 text-center">
        Generate Your Short URL
      </h1>
      <div className="flex flex-col gap-4">
        <input
          value={url}
          className="px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-colors"
          type="text"
          placeholder="Enter your long URL"
          onChange={(e) => {
            seturl(e.target.value);
          }}
        />

        <input
          value={shorturl}
          className="px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-colors"
          type="text"
          placeholder="Enter your preferred short name (e.g., my-link)"
          onChange={(e) => {
            setshorturl(e.target.value);
          }}
        />
        <button
          onClick={generate}
          className="bg-purple-600 hover:bg-purple-700 transition-colors duration-300 cursor-pointer rounded-lg shadow-lg px-6 py-3 my-3 text-white font-bold text-lg disabled:bg-purple-300 disabled:cursor-not-allowed"
          disabled={!url || !shorturl}>
          Generate
        </button>
      </div>
      {generated && (
        <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg text-center">
          <span className="font-semibold">Your short URL is ready:</span>
          <div className="mt-2">
            <Link
              target="_blank"
              href={generated}
              className="font-mono text-lg text-purple-700 hover:text-purple-900 underline break-all"
            >
              {generated}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shorten;
