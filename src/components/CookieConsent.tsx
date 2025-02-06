"use client";

import { useState, useEffect } from "react";

export function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const hasConsented = localStorage.getItem("cookieConsent");
    if (!hasConsented) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setShowConsent(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "false");
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-100 border-t border-dark-200 dark:border-dark-800 p-4 md:p-6 z-50">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm text-dark-600 dark:text-gray-400">
              We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.{" "}
              <a
                href="/privacy"
                className="text-dark-900 dark:text-white hover:underline"
              >
                Learn more
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleDecline}
              className="text-sm text-dark-500 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 text-sm bg-dark-100 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-opacity"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 