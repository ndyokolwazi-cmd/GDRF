import gdrfLogo from "../assets/gdrf-logo-footer-white.png";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src={gdrfLogo} 
                alt="GDRF Logo" 
                className="h-24 w-24 sm:h-32 sm:w-32 md:h-40 md:w-40 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="text-3xl font-inter font-bold text-white hidden">GDRF</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Global Disaster Relief Foundation is committed to creating lasting change through education, emergency response, digital literacy, and community development across South Africa.
            </p>
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Follow Our Journey</h4>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/GDRF_KZN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-lg transition-colors group"
                  title="Follow us on Instagram @GDRF_KZN"
                >
                  <i className="fab fa-instagram text-lg"></i>
                </a>
                <a
                  href="https://facebook.com/GlobalDisasterReliefFoundationNPC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors group"
                  title="Like our Facebook page"
                >
                  <i className="fab fa-facebook-f text-lg"></i>
                </a>
              </div>
              <div className="mt-3 text-sm text-gray-400">
                <p><i className="fab fa-instagram text-pink-400 mr-2"></i>@GDRF_KZN</p>
                <p><i className="fab fa-facebook text-blue-400 mr-2"></i>Global Disaster Relief Foundation NPC</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-inter font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/work" className="text-gray-300 hover:text-white transition-colors">Our Work</a></li>
              <li><a href="/computer-centre" className="text-gray-300 hover:text-white transition-colors">Computer Centre</a></li>
              <li><a href="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</a></li>
              <li><a href="/blog" className="text-gray-300 hover:text-white transition-colors">News</a></li>
              <li><a href="/campaigns" className="text-gray-300 hover:text-white transition-colors">Campaigns</a></li>
              <li><a href="/newsletters" className="text-gray-300 hover:text-white transition-colors">Newsletters</a></li>
              <li><a href="/archives" className="text-gray-300 hover:text-white transition-colors">Archives</a></li>
              <li><a href="/donate" className="text-gray-300 hover:text-white transition-colors">Donate</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-inter font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2"></i>
                23 Morling Street, Howick
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-2"></i>
                033 004 0058
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                office@gdrf.co.za
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 GDRF. All Rights Reserved. | Non-profit Company (NPC) | Section 18A Tax Exemption
          </p>
        </div>
      </div>
    </footer>
  );
}
