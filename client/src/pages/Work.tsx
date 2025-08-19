export default function Work() {
  return (
    <div className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Our Work</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            We focus on three key areas to create lasting change in communities across South Africa.
          </p>
        </div>

        <div className="space-y-16">
          {/* Disaster Preparedness & Relief Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-6">
                  <div className="bg-primary bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-shield-alt text-3xl text-primary"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Disaster Preparedness & Relief</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  We focus on proactive disaster preparedness and rapid emergency response to protect communities. Through strategic partnerships and community education, we build resilience before disasters strike.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Bilingual Flyer Distribution</h4>
                    <p className="text-sm text-neutral-900">Community education through bilingual awareness materials on disaster preparedness.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Strategic Partnerships</h4>
                    <p className="text-sm text-neutral-900">MOUs with COGTA & Provincial Disaster Centre for coordinated response.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Emergency Responses</h4>
                    <p className="text-sm text-neutral-900">Rapid deployment and coordination during disaster events.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Community Resilience</h4>
                    <p className="text-sm text-neutral-900">Building long-term preparedness and response capabilities.</p>
                  </div>
                </div>
              </div>
              <div className="h-64 lg:h-auto">
                <img
                  src="/attached_assets/WhatsApp Image 2025-06-18 at 03.09.06_1750727763799.jpeg"
                  alt="GDRF disaster preparedness training with community members"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Skills Development & Training Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="h-64 lg:h-auto order-2 lg:order-1 relative">
                <div className="relative overflow-hidden h-full">
                  <img
                    src="/attached_assets/generated_images/Modern_computer_training_center_7a1c476c.png"
                    alt="GDRF Computer Centre - Under Construction"
                    className="w-full h-full object-cover"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                  
                  {/* Under Construction Banner */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-yellow-400 text-black px-6 py-3 transform -rotate-12 shadow-xl">
                      <div className="text-center">
                        <i className="fas fa-hard-hat text-lg mb-1 block"></i>
                        <h3 className="text-md font-bold uppercase tracking-wider">Under Construction</h3>
                        <p className="text-xs font-medium mt-1">Coming Soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-8 lg:p-12 order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-500 bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-graduation-cap text-3xl text-blue-500"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Skills Development & Training</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  Empowering communities through digital literacy and educational programs that prepare individuals for modern employment opportunities and personal growth.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Computer Literacy with Olwazini Discovery Centre</h4>
                    <p className="text-sm text-neutral-900">Basic computer literacy programs in partnership with Olwazini Discovery Centre.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Youth Engagement Events</h4>
                    <p className="text-sm text-neutral-900">Interactive workshops and activities that engage young people in learning.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Educational Exhibitions</h4>
                    <p className="text-sm text-neutral-900">Community exhibitions showcasing educational resources and opportunities.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Digital Skills Training</h4>
                    <p className="text-sm text-neutral-900">Comprehensive training programs covering essential digital skills.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Community Upliftment Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-6">
                  <div className="bg-accent bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-users text-3xl text-accent"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Community Upliftment</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  Fostering resilience in vulnerable communities through targeted workshops, dialogues, and engagement programs that address specific community needs and promote social development.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Youth Workshops & Hygiene Packs</h4>
                    <p className="text-sm text-neutral-900">Empowering youth through educational workshops and providing essential hygiene supplies.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Community Clean-ups</h4>
                    <p className="text-sm text-neutral-900">Organizing community clean-up initiatives to improve living environments.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Consent Workshops for Grade 5-7 Girls</h4>
                    <p className="text-sm text-neutral-900">Age-appropriate education on personal safety and consent for young girls.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Dialogues at NMCSM & G20 DRR</h4>
                    <p className="text-sm text-neutral-900">Facilitating important conversations at Nelson Mandela Capture Site Museum and G20 DRR participation.</p>
                  </div>
                </div>
              </div>
              <div className="h-64 lg:h-auto">
                <img
                  src="/attached_assets/WhatsApp Image 2025-06-18 at 03.09.03 (2)_1750727763798.jpeg"
                  alt="GDRF community upliftment and clean-up initiative"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CSI Partnership Section */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-inter font-bold mb-4">Partnership & CSI Opportunities</h2>
              <p className="text-xl opacity-90 max-w-4xl mx-auto">
                Join us in creating lasting impact through Corporate Social Investment partnerships and strategic collaborations that benefit communities across South Africa.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                  <i className="fas fa-handshake text-3xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Corporate Partnerships</h3>
                <p className="opacity-90">Strategic partnerships with businesses to amplify community impact and corporate social responsibility goals.</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                  <i className="fas fa-donate text-3xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Donation Programs</h3>
                <p className="opacity-90">Flexible donation opportunities including one-time contributions, monthly giving, and project-specific funding.</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                  <i className="fas fa-users-cog text-3xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">Skills-Based Volunteering</h3>
                <p className="opacity-90">Professional volunteers contributing expertise in technology, training, and capacity building for our programs.</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <a
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                Partner With Us <i className="fas fa-arrow-right ml-2"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Gallery CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8">
            <h2 className="text-3xl font-inter font-bold mb-4">See More of Our Work</h2>
            <p className="text-xl opacity-90 mb-6">Explore our gallery to see more images from our campaigns, fundraisers, and community initiatives.</p>
            <a
              href="/gallery"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              View Gallery <i className="fas fa-images ml-2"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
