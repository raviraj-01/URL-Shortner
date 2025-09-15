import React from "react";

const AboutPage = () => {
  return (
    <div className="container mx-auto max-w-3xl bg-purple-50 my-12 p-8 rounded-xl shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold text-purple-800 mb-6 text-center">
        About URL-Shortener
      </h1>
      <div className="space-y-4 text-lg text-gray-700">
        <p>
          Welcome to URL-Shortener, your simple and privacy-focused solution for
          creating clean and manageable links. We believe that shortening a URL
          shouldn&apos;t be complicated or require you to give up your personal
          data.
        </p>
        <p>
          Our mission is to provide a straightforward and efficient tool that
          just works. Unlike many other services, we don&apos;t track your
          clicks, sell your data, or force you to sign up. We created this
          service because we saw a need for a URL shortener that respects your
          privacy and gets the job done without any fuss.
        </p>
        <h2 className="text-2xl font-bold text-purple-700 pt-4">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>
            <strong>Simple & Fast:</strong> Get your short URL in seconds with a
            clean and intuitive interface.
          </li>
          <li>
            <strong>Privacy First:</strong> We don&apos;t require logins and we
            don&apos;t track your links. Your data is yours.
          </li>
          <li>
            <strong>Customizable:</strong> Choose your own preferred short link
            text to make your URLs memorable.
          </li>
          <li>
            <strong>Free to Use:</strong> This service is completely free, built
            for everyone to use.
          </li>
        </ul>
        <p className="pt-4">
          Thank you for using URL-Shortener. We hope you find it useful!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
