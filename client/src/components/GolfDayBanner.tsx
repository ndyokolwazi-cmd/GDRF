import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Link } from 'wouter';

export default function GolfDayBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if banner was previously dismissed
    const dismissed = localStorage.getItem('golfDayBanner2025Dismissed');
    const dismissedDate = dismissed ? new Date(dismissed) : null;
    const currentDate = new Date();
    
    // Show banner if not dismissed or if dismissed more than 7 days ago
    if (!dismissed || (dismissedDate && (currentDate.getTime() - dismissedDate.getTime()) > 7 * 24 * 60 * 60 * 1000)) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('golfDayBanner2025Dismissed', new Date().toISOString());
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 z-50 bg-black bg-opacity-75 flex items-start justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full relative my-4 sm:my-8">
        {/* Close button - Always visible at top */}
        <div className="sticky top-0 z-20 flex justify-end p-2 bg-white rounded-t-lg">
          <button
            onClick={handleDismiss}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full p-3 shadow-lg transition-colors border-2 border-white"
            aria-label="Close banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 px-4 sm:px-6 pb-6 -mt-2">
          {/* Golf Day Advertisement */}
          <div className="space-y-3 sm:space-y-4">
            <img
              src="/attached_assets/GDRF GOLF DAY Advert_1755685572302.jpeg"
              alt="GDRF Golf Day 2025 - October 3rd"
              className="w-full h-auto rounded-lg shadow-md max-h-48 sm:max-h-none object-contain"
            />
            <div className="text-center">
              <Link href="/contact">
                <button className="bg-primary text-white px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2 text-sm sm:text-base">
                  Get Involved
                  <i className="fas fa-arrow-right"></i>
                </button>
              </Link>
            </div>
          </div>

          {/* SnapScan QR Code for Donations */}
          <div className="flex flex-col items-center justify-center space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-2xl font-inter font-bold text-neutral-900 text-center">
              Support GDRF
            </h3>
            <p className="text-neutral-700 text-center max-w-sm text-sm sm:text-base px-2">
              Scan here to make a donation or payment. Please reference your payment for tracking.
            </p>
            <img
              src="/attached_assets/SnapCode_peav-9Cg_1755685708178.png"
              alt="GDRF SnapScan QR Code for Donations"
              className="w-40 sm:w-64 h-auto rounded-lg shadow-md"
            />
            <div className="text-center text-xs sm:text-sm text-neutral-600 bg-gray-50 p-2 sm:p-3 rounded-lg">
              <p><strong>Banking Details:</strong></p>
              <p>FNB Account: 63109116459</p>
              <p className="mt-1 sm:mt-2 text-xs">Please reference your payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}