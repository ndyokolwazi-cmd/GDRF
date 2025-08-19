export default function ComputerCentre() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Computer Centre Launch</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            Bridging the digital divide through comprehensive computer literacy programs designed to empower youth and communities with essential digital skills.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-6">Basic Computer Literacy for Youth</h2>
            <p className="text-lg text-neutral-900 mb-6">
              Our Computer Centre focuses on providing basic computer literacy training specifically designed for youth in our communities. This program serves as a foundation for digital empowerment and future employment opportunities.
            </p>
            <p className="text-lg text-neutral-900 mb-6">
              The program is facilitated through a combination of hands-on training, interactive workshops, and peer-to-peer learning sessions. Our experienced instructors guide participants through practical exercises that build confidence in using digital tools.
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Data Management Module</h3>
              <p className="text-neutral-900">
                One of our key program modules covers comprehensive data management skills, including file organization, database basics, spreadsheet management, and digital file security. Participants learn how to create, organize, and protect digital information effectively.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src="/attached_assets/generated_images/Modern_computer_training_center_7a1c476c.png"
                alt="GDRF Computer Centre - Under Construction"
                className="w-full h-auto"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-60 rounded-xl"></div>
              
              {/* Under Construction Banner */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-yellow-400 text-black px-8 py-4 transform -rotate-12 shadow-xl">
                  <div className="text-center">
                    <i className="fas fa-hard-hat text-2xl mb-2 block"></i>
                    <h3 className="text-xl font-bold uppercase tracking-wider">Under Construction</h3>
                    <p className="text-sm font-medium mt-1">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Program Details */}
        <div className="bg-neutral-50 rounded-xl p-8 mb-16">
          <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-8 text-center">How Our Program Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-users-cog text-3xl text-primary"></i>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Small Group Sessions</h3>
              <p className="text-neutral-900">Classes are limited to 8-10 participants to ensure personalized attention and effective learning.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary bg-opacity-10 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-chalkboard-teacher text-3xl text-secondary"></i>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Hands-On Learning</h3>
              <p className="text-neutral-900">Practical exercises and real-world applications help participants build confidence with technology.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent bg-opacity-10 p-4 rounded-lg inline-block mb-4">
                <i className="fas fa-certificate text-3xl text-accent"></i>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">Certification Program</h3>
              <p className="text-neutral-900">Participants receive certificates upon completion, validating their newly acquired digital skills.</p>
            </div>
          </div>
        </div>

        {/* Modules Covered */}
        <div className="mb-16">
          <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-8 text-center">Program Modules</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Foundation Skills</h3>
              <ul className="space-y-2 text-neutral-900">
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Computer basics and navigation</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Internet browsing and safety</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Email creation and management</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Digital communication skills</li>
              </ul>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Data Management</h3>
              <ul className="space-y-2 text-neutral-900">
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>File organization and storage</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Spreadsheet creation and analysis</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Database fundamentals</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Data backup and security</li>
              </ul>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Office Applications</h3>
              <ul className="space-y-2 text-neutral-900">
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Word processing and document formatting</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Presentation creation and design</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Basic graphic design principles</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Printing and document sharing</li>
              </ul>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Career Preparation</h3>
              <ul className="space-y-2 text-neutral-900">
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>CV creation and formatting</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Online job search techniques</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Digital portfolio development</li>
                <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Professional email communication</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8 text-center">
          <h2 className="text-3xl font-inter font-bold mb-4">Get Involved</h2>
          <p className="text-xl opacity-90 mb-6">Support our Computer Centre and help bridge the digital divide in our communities.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Volunteer as Instructor
            </a>
            <a
              href="/contact"
              className="bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Sponsor Equipment
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}