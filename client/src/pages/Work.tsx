export default function Work() {
  return (
    <div className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Our Work</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            We focus on four key areas to create lasting change in communities across South Africa, including our innovative Computer Centre initiative.
          </p>
        </div>

        <div className="space-y-16">
          {/* Education Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-6">
                  <div className="bg-secondary bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-graduation-cap text-3xl text-secondary"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Education</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  We believe education is the foundation of community development. Our education programs focus on providing quality learning opportunities, infrastructure development, and support systems that enable children and young adults to reach their full potential.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Field Trips</h4>
                    <p className="text-sm text-neutral-900">Educational excursions that broaden horizons and enhance learning experiences.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Scholarships</h4>
                    <p className="text-sm text-neutral-900">Financial support for deserving students to continue their education.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">School Rebuilding</h4>
                    <p className="text-sm text-neutral-900">Infrastructure development to create safe, modern learning environments.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Resources</h4>
                    <p className="text-sm text-neutral-900">Providing books, computers, and educational materials to schools in need.</p>
                  </div>
                </div>
              </div>
              <div className="h-64 lg:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Children in educational program"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Disaster Relief Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="h-64 lg:h-auto order-2 lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Disaster relief emergency response"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="bg-primary bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-hands-helping text-3xl text-primary"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Disaster Relief</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  When disaster strikes, we're ready to respond. Our disaster relief programs provide immediate emergency response, coordinated aid distribution, and temporary shelter solutions to help communities recover and rebuild stronger.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Emergency Response</h4>
                    <p className="text-sm text-neutral-900">Rapid deployment teams for immediate disaster response and assessment.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Aid Distribution</h4>
                    <p className="text-sm text-neutral-900">Coordinated distribution of food, water, medical supplies, and essentials.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Temporary Shelters</h4>
                    <p className="text-sm text-neutral-900">Safe, dignified housing solutions for displaced families and individuals.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Recovery Support</h4>
                    <p className="text-sm text-neutral-900">Long-term assistance to help communities rebuild and become more resilient.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Computer Centre Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-500 bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-computer text-3xl text-blue-500"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Computer Centre</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  Our Computer Centre initiative bridges the digital divide by providing essential computer skills and digital literacy training. This program empowers community members with the technological skills needed for modern employment and entrepreneurship opportunities.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Digital Literacy Training</h4>
                    <p className="text-sm text-neutral-900">Basic computer skills, internet navigation, and digital communication.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Office Skills Programs</h4>
                    <p className="text-sm text-neutral-900">Microsoft Office suite, document creation, and data management.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Job Preparation</h4>
                    <p className="text-sm text-neutral-900">CV writing, online job searching, and digital interview skills.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Youth Programs</h4>
                    <p className="text-sm text-neutral-900">Coding basics, online learning platforms, and digital entrepreneurship.</p>
                  </div>
                </div>
              </div>
              <div className="h-64 lg:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Computer centre digital literacy training"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Community Upliftment Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="h-64 lg:h-auto order-2 lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Community development project"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="bg-accent bg-opacity-10 p-4 rounded-lg mr-4">
                    <i className="fas fa-users text-3xl text-accent"></i>
                  </div>
                  <h2 className="text-3xl font-inter font-bold text-neutral-900">Community Upliftment</h2>
                </div>
                <p className="text-lg text-neutral-900 mb-6">
                  Sustainable development is at the heart of our community upliftment programs. We work with communities to develop local capacity, create economic opportunities, and build the infrastructure needed for long-term prosperity.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Livelihood Programs</h4>
                    <p className="text-sm text-neutral-900">Skills training and micro-enterprise development for sustainable income generation.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Health Facilities</h4>
                    <p className="text-sm text-neutral-900">Building and supporting clinics and health centers in underserved areas.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Skills Empowerment</h4>
                    <p className="text-sm text-neutral-900">Technical and vocational training programs for youth and adults.</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-neutral-900 mb-2">Infrastructure Development</h4>
                    <p className="text-sm text-neutral-900">Water systems, roads, and community facilities that support growth.</p>
                  </div>
                </div>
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
      </div>
    </div>
  );
}
