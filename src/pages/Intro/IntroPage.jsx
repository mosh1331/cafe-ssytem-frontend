import React from 'react'

import { useEffect, useState } from "react";

const IntroPage = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true
});
  const formattedDate = time.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200 flex items-center justify-center px-6">
      <div className="bg-white shadow-2xl rounded-3xl p-12 max-w-4xl w-full text-center border border-amber-200">
        
        {/* Title */}
        <h1 className="text-6xl font-extrabold text-amber-800 mb-4 tracking-wide">
          Beegum Chai Cafe
        </h1>

        <h2 className="text-3xl font-semibold text-gray-700 mb-8">
          Management System
        </h2>

        {/* Divider */}
        <div className="w-32 h-1 bg-amber-500 mx-auto rounded-full mb-10"></div>

        {/* Live Clock */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 shadow-inner">
          <p className="text-2xl text-gray-600 mb-3">{formattedDate}</p>
          <p className="text-5xl font-bold text-amber-700 tracking-widest">
            {formattedTime}
          </p>
        </div>

        {/* Footer Text */}
        <p className="mt-10 text-xl text-gray-500">
          Welcome to the Beegum Chai Cafe Admin Panel
        </p>
      </div>
    </div>
  );
};

export default IntroPage;
