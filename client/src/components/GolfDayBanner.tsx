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
    <div className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6 p-6 relative">
          {/* Golf Day Advertisement */}
          <div className="space-y-4">
            <img
              src="/attached_assets/GDRF GOLF DAY Advert_1755685572302.jpeg"
              alt="GDRF Golf Day 2025 - October 3rd"
              className="w-full h-auto rounded-lg shadow-md"
            />
            <div className="text-center">
              <Link href="/contact">
                <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2">
                  Get Involved
                  <i className="fas fa-arrow-right"></i>
                </button>
              </Link>
            </div>
          </div>

          {/* SnapScan QR Code for Donations */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <h3 className="text-2xl font-inter font-bold text-neutral-900 text-center">
              Support GDRF
            </h3>
            <p className="text-neutral-700 text-center max-w-sm">
              Scan here to make a donation or payment. Please reference your payment for tracking.
            </p>
            <img
              src="/attached_assets/SnapCode_peav-9Cg_1755685708178.png"
              alt="GDRF SnapScan QR Code for Donations"
              className="w-64 h-auto rounded-lg shadow-md"
            />
            <div className="text-center text-sm text-neutral-600 bg-gray-50 p-3 rounded-lg">
              <p><strong>Banking Details:</strong></p>
              <p>FNB Account: 63109116459</p>
              <p className="mt-2 text-xs">Please reference your payment</p>
            </div>
          </div>
          
          {/* Close button positioned at bottom-right of content */}
          <button
            onClick={handleDismiss}
            className="absolute bottom-4 right-4 bg-red-500 hover:bg-red-600 text-white rounded-full p-3 shadow-lg transition-colors border-2 border-white z-10"
            aria-label="Close banner"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}