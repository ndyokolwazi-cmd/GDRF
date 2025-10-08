export default function Donate() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Support Our Work</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            Your donation helps us provide essential services to communities in need. Every contribution makes a difference in creating lasting change through education, disaster relief, and community development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Banking Details */}
          <div className="bg-blue-50 rounded-xl p-8">
            <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-6">Banking Details</h2>
            <div className="space-y-4 text-neutral-900">
              <div className="flex items-start">
                <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                  <i className="fas fa-university text-primary"></i>
                </div>
                <div>
                  <h4 className="font-semibold">Bank</h4>
                  <p>FNB</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                  <i className="fas fa-credit-card text-primary"></i>
                </div>
                <div>
                  <h4 className="font-semibold">Account Number</h4>
                  <p className="text-lg font-mono">63109116459</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                  <i className="fas fa-building text-primary"></i>
                </div>
                <div>
                  <h4 className="font-semibold">Account Name</h4>
                  <p>Global Disaster Relief Foundation</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                  <i className="fas fa-code-branch text-primary"></i>
                </div>
                <div>
                  <h4 className="font-semibold">Branch Code</h4>
                  <p className="text-lg font-mono">250655</p>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                <p className="text-sm text-neutral-700">
                  <i className="fas fa-info-circle text-yellow-600 mr-2"></i>
                  Please reference your payment for proper tracking and to receive a Section 18A tax certificate.
                </p>
              </div>
            </div>
          </div>

          {/* SnapScan & Digital Payment */}
          <div className="space-y-8">
            <div className="bg-green-50 rounded-xl p-8">
              <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-6">Scan to Donate</h2>
              <div className="text-center">
                <img
                  src="/attached_assets/SnapCode_peav-9Cg_1755685708178.png"
                  alt="SnapScan QR Code for GDRF Donations"
                  className="w-64 h-auto rounded-lg shadow-md mx-auto mb-4"
                />
                <p className="text-neutral-700 mb-4">Scan with your SnapScan app to donate instantly</p>
                <a
                  href="https://pos.snapscan.io/qr/peav-9Cg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  data-testid="button-snapscan-link"
                >
                  <i className="fas fa-external-link-alt mr-2"></i>
                  Open SnapScan Link
                </a>
              </div>
            </div>

            {/* Back-a-Buddy */}
            <div className="bg-purple-50 rounded-xl p-8">
              <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-4">Back-a-Buddy Campaign</h2>
              <p className="text-neutral-700 mb-4">
                Support our ongoing projects through our Back-a-Buddy fundraising platform. Your contribution helps fund specific initiatives with transparent tracking.
              </p>
              <a
                href="https://www.backabuddy.co.za/campaign/global-disaster-relief-foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                data-testid="button-backabuddy"
              >
                <i className="fas fa-hand-holding-heart mr-2"></i>
                Donate via Back-a-Buddy
              </a>
            </div>
          </div>
        </div>

        {/* Impact of Donations */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8">
          <h2 className="text-3xl font-inter font-bold mb-6 text-center">Your Impact</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-4">
                <i className="fas fa-laptop text-4xl mb-2"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Digital Literacy</h3>
              <p className="text-sm opacity-90">Your donations fund computer equipment and training programs for youth development</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-4">
                <i className="fas fa-hands-helping text-4xl mb-2"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Disaster Relief</h3>
              <p className="text-sm opacity-90">Support emergency response efforts and community recovery programs</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-4">
                <i className="fas fa-users text-4xl mb-2"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Programs</h3>
              <p className="text-sm opacity-90">Enable workshops, educational initiatives, and skills development</p>
            </div>
          </div>
        </div>

        {/* Tax Benefits */}
        <div className="mt-12 bg-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-inter font-semibold text-neutral-900 mb-4">Section 18A Tax Benefits</h2>
          <p className="text-neutral-700 mb-4">
            GDRF is a registered Public Benefit Organization (PBO). All donations qualify for tax deductions under Section 18A of the South African Income Tax Act. We will provide you with a tax certificate for your donation.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-neutral-700">
            <div className="flex items-start">
              <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
              <span>Tax-deductible donations for individuals and corporates</span>
            </div>
            <div className="flex items-start">
              <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
              <span>Transparent use of funds with annual reporting</span>
            </div>
            <div className="flex items-start">
              <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
              <span>Direct impact on community development</span>
            </div>
            <div className="flex items-start">
              <i className="fas fa-check-circle text-secondary mr-3 mt-1"></i>
              <span>Recognition for corporate social responsibility</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
