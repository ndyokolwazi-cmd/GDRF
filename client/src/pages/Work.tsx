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
              <div className="h-64 lg:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Community development project"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
