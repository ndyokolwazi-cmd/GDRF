import { Link } from "wouter";

import WhatsApp_Image_2025_08_19_at_11_53_07 from "@assets/WhatsApp Image 2025-08-19 at 11.53.07.jpeg";

export default function Home() {

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
          }}
        >
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-inter font-bold mb-6 leading-tight">
            <span className="text-accent">Empowering Communities,</span><br />
            Restoring Lives
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            GDRF is dedicated to demonstrating the principles of Ubuntu through tangible actions. Our focus areas include disaster preparedness and relief, educational upliftment, and fostering resilience in vulnerable communities. To fulfill these objectives, we aim to secure funding to address our operational needs and expand our reach, ensuring that we can continue to make a meaningful impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-center"
            >
              Support Our Work
            </Link>
            <Link
              href="/about"
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold transition-all backdrop-blur-sm text-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
      {/* Focus Areas Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Our Focus Areas</h2>
            <p className="text-xl text-neutral-900 max-w-3xl mx-auto">We focus on three key areas to create lasting change in communities across South Africa.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Disaster Preparedness */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src={WhatsApp_Image_2025_08_19_at_11_53_07}
                alt="Disaster preparedness and relief"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-shield-alt text-2xl text-primary"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Disaster Preparedness</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Proactive disaster preparedness and rapid emergency response to protect communities.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Bilingual flyer distribution</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>MOUs with COGTA & Provincial Disaster Centre</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Emergency responses</li>
                </ul>
              </div>
            </div>

            {/* Skills Development */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="/attached_assets/WhatsApp Image 2025-06-18 at 03.09.05_1750727763799.jpeg"
                alt="GDRF educational support and skills development program"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-500 bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-graduation-cap text-2xl text-blue-500"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Skills Development</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Empowering communities through computer literacy and educational programs.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Basic computer literacy with Olwazini Discovery Centre</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Youth engagement events</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Educational exhibitions</li>
                </ul>
              </div>
            </div>

            {/* Community Upliftment */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="/attached_assets/WhatsApp Image 2025-06-18 at 03.09.00 (2)_1750727671097.jpeg"
                alt="GDRF community engagement and upliftment initiatives"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-accent bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-users text-2xl text-accent"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Community Upliftment</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Fostering resilience through workshops, dialogues, and community engagement.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Youth workshops & hygiene packs</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Consent workshops for Grade 5-7 girls</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Dialogues at NMCSM & G20 DRR participation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Featured Programs</h2>
            <p className="text-xl text-neutral-900 max-w-3xl mx-auto">Discover our key initiatives making a difference in communities across South Africa.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Computer Centre Feature */}
            <div className="bg-blue-50 rounded-xl p-8 card-hover">
              <div className="flex items-center mb-6">
                <div className="bg-blue-500 bg-opacity-10 p-4 rounded-lg mr-4">
                  <i className="fas fa-laptop text-3xl text-blue-500"></i>
                </div>
                <h3 className="text-2xl font-inter font-bold text-neutral-900">Computer Centre Launch</h3>
              </div>
              <p className="text-neutral-900 mb-6">
                Our new Computer Centre provides basic computer literacy training for youth, focusing on data management and essential digital skills to prepare them for future employment opportunities.
              </p>
              <Link
                href="/computer-centre"
                className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold"
              >
                Learn More <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>

            {/* Nelson Mandela Capture Site Partnership */}
            <div className="bg-green-50 rounded-xl p-8 card-hover">
              <div className="flex items-center mb-6">
                <div className="bg-green-500 bg-opacity-10 p-4 rounded-lg mr-4">
                  <i className="fas fa-handshake text-3xl text-green-500"></i>
                </div>
                <h3 className="text-2xl font-inter font-bold text-neutral-900">Nelson Mandela Capture Site Partnership</h3>
              </div>
              <p className="text-neutral-900 mb-6">
                We collaborate with the Nelson Mandela Capture Site Museum to facilitate important community dialogues and educational programs that embody the spirit of Ubuntu and social justice.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-green-500 hover:text-green-600 font-semibold"
              >
                Read More <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Get Involved Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-inter font-bold text-white mb-6">Get Involved</h2>
            <p className="text-xl text-white mb-8 max-w-3xl mx-auto opacity-90">
              Every contribution makes a difference. Help us build stronger, more resilient communities across South Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Donate */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center card-hover">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-heart text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Donate</h3>
              <p className="text-white opacity-90 mb-4 text-sm">Support our programs with a financial contribution that directly impacts communities in need.</p>
              <Link
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100 px-6 py-2 rounded-lg font-semibold transition-colors inline-block"
              >
                Donate Now
              </Link>
            </div>

            {/* Volunteer */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center card-hover">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-hands-helping text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Volunteer</h3>
              <p className="text-white opacity-90 mb-4 text-sm">Join our team of dedicated volunteers and make a hands-on difference in your community.</p>
              <Link
                href="/contact"
                className="bg-accent hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors inline-block"
              >
                Get Involved
              </Link>
            </div>

            {/* Partner */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center card-hover">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-handshake text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Partner</h3>
              <p className="text-white opacity-90 mb-4 text-sm">Explore CSI partnership opportunities and corporate collaboration to amplify our impact.</p>
              <Link
                href="/contact"
                className="bg-secondary hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors inline-block"
              >
                Partner With Us
              </Link>
            </div>

            {/* Sponsor */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center card-hover">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-star text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Sponsor</h3>
              <p className="text-white opacity-90 mb-4 text-sm">Sponsor specific programs or events and receive recognition for your community investment.</p>
              <Link
                href="/contact"
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors inline-block"
              >
                Sponsor Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Latest Newsletter Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Latest Update</h2>
            <p className="text-xl text-neutral-900 max-w-3xl mx-auto">Stay informed about our ongoing projects and impact stories.</p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary via-secondary to-primary p-8 text-white text-center">
              <p className="text-sm uppercase tracking-wider mb-2">www.gdrf.co.za</p>
              <h3 className="text-3xl md:text-4xl font-inter font-bold mb-2">JANUARY 2026 NEWSLETTER</h3>
              <p className="text-lg opacity-90">Community Support, Events & What's Ahead</p>
            </div>
            <div className="p-8">
              <div className="flex items-center mb-4">
                <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">Latest Newsletter</span>
                <span className="text-neutral-900 text-sm ml-4">January 2026</span>
              </div>
              <h3 className="text-2xl font-inter font-bold text-neutral-900 mb-4">January 2026 Newsletter</h3>
              <p className="text-neutral-900 mb-6 text-lg">
                As we start the new year, we share updates on community support efforts including helping the Ngubane family after a house fire, our upcoming move to new premises, and strengthening disaster preparedness through workshops and collaboration.
              </p>
              <ul className="text-neutral-700 mb-6 space-y-2">
                <li className="flex items-start"><i className="fas fa-check-circle text-secondary mr-2 mt-1"></i>Supporting the Ngubane family after devastating house fire</li>
                <li className="flex items-start"><i className="fas fa-check-circle text-secondary mr-2 mt-1"></i>New premises expected to be fully operational by end of February</li>
                <li className="flex items-start"><i className="fas fa-check-circle text-secondary mr-2 mt-1"></i>Disaster Risk & Vulnerability Workshop (27-29 January 2026)</li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/attached_assets/GDRF-Newsletter-January-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                  data-testid="button-download-latest-newsletter"
                >
                  <i className="fas fa-download mr-2"></i>
                  Download Newsletter
                </a>
                <Link
                  href="/newsletters"
                  className="text-primary hover:text-blue-700 font-semibold inline-flex items-center px-6 py-3"
                >
                  View All Newsletters <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
