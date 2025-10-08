import WhatsApp_Image_2025_08_20_at_12_47_21 from "@assets/WhatsApp Image 2025-08-20 at 12.47.21.jpeg";
import cogtaLogo from "../assets/cogta-logo.jpg";
import michaelhouseLogo from "../assets/michaelhouse-logo.png";

export default function About() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-6">About GDRF</h1>
            <p className="text-lg text-neutral-900 mb-6">
              Global Disaster Relief Foundation (GDRF) is a Section 18A non-profit company registered in South Africa. We are inspired by Nelson Mandela's profound words:
            </p>
            <blockquote className="text-xl italic text-primary font-medium mb-6 pl-4 border-l-4 border-primary">
              "Education is the most powerful weapon which you can use to change the world."
            </blockquote>
            <p className="text-lg text-neutral-900 mb-6">
              Our values of compassion, integrity, sustainable development, and Ubuntu guide everything we do. We collaborate with institutions like the Nelson Mandela Capture Site Museum to create meaningful impact in our communities.
            </p>
            
            <div className="bg-neutral-50 p-6 rounded-lg">
              <h3 className="text-xl font-inter font-semibold text-neutral-900 mb-4">Legal Status</h3>
              <ul className="space-y-2 text-neutral-900">
                <li className="flex items-center"><i className="fas fa-certificate text-secondary mr-3"></i>Section 18A Tax Exemption</li>
                <li className="flex items-center"><i className="fas fa-building text-secondary mr-3"></i>Non-profit Company (NPC)</li>
                <li className="flex items-center"><i className="fas fa-shield-alt text-secondary mr-3"></i>Legal Personality & Perpetual Succession</li>
              </ul>
            </div>
          </div>
          
          <div>
            <img
              src={WhatsApp_Image_2025_08_20_at_12_47_21}
              alt="GDRF team members collaborating"
              className="rounded-xl shadow-lg w-full"
            />
            
            {/* Timeline */}
            <div className="mt-8">
              <h3 className="text-xl font-inter font-semibold text-neutral-900 mb-4">Key Milestones</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary w-3 h-3 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-neutral-900">2020</p>
                    <p className="text-neutral-900">GDRF established as NPC</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-secondary w-3 h-3 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-neutral-900">2021</p>
                    <p className="text-neutral-900">Section 18A registration obtained</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-accent w-3 h-3 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-neutral-900">2022-2025</p>
                    <p className="text-neutral-900">Expanded operations across KZN</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision and Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-primary to-blue-600 text-white p-8 rounded-xl">
            <div className="flex items-center mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4">
                <i className="fas fa-eye text-3xl"></i>
              </div>
              <h2 className="text-3xl font-inter font-bold">Our Vision</h2>
            </div>
            <p className="text-lg leading-relaxed">
              To be a leading force in community empowerment across South Africa, creating sustainable pathways out of poverty through education, disaster preparedness, and the embodiment of Ubuntu principles in all our interventions.
            </p>
          </div>

          <div className="bg-gradient-to-br from-secondary to-green-600 text-white p-8 rounded-xl">
            <div className="flex items-center mb-4">
              <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4">
                <i className="fas fa-bullseye text-3xl"></i>
              </div>
              <h2 className="text-3xl font-inter font-bold">Our Mission</h2>
            </div>
            <p className="text-lg leading-relaxed">
              To provide dignified relief to disaster-affected communities while building long-term resilience through skills development, digital literacy, and community upliftment programs that honor the spirit of Ubuntu.
            </p>
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-20">
          <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4 text-center">What We Do</h2>
          <p className="text-xl text-neutral-700 text-center max-w-3xl mx-auto mb-12">
            Our comprehensive approach addresses immediate needs while building sustainable community capacity
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Education */}
            <div className="bg-blue-50 rounded-xl p-8">
              <div className="bg-blue-500 bg-opacity-10 p-4 rounded-lg w-fit mb-4">
                <i className="fas fa-graduation-cap text-4xl text-blue-500"></i>
              </div>
              <h3 className="text-2xl font-inter font-bold text-neutral-900 mb-4">Education & Skills Development</h3>
              <p className="text-neutral-700 mb-4">
                We empower individuals with the knowledge and skills needed for economic participation and personal growth.
              </p>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-blue-500 mr-2 mt-1"></i>
                  <span>Computer literacy and digital skills training</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-blue-500 mr-2 mt-1"></i>
                  <span>Youth educational support programs</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-blue-500 mr-2 mt-1"></i>
                  <span>Educational exhibitions and workshops</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-blue-500 mr-2 mt-1"></i>
                  <span>Partnership with educational institutions</span>
                </li>
              </ul>
            </div>

            {/* Disaster Relief */}
            <div className="bg-red-50 rounded-xl p-8">
              <div className="bg-red-500 bg-opacity-10 p-4 rounded-lg w-fit mb-4">
                <i className="fas fa-hands-helping text-4xl text-red-500"></i>
              </div>
              <h3 className="text-2xl font-inter font-bold text-neutral-900 mb-4">Disaster Relief & Response</h3>
              <p className="text-neutral-700 mb-4">
                Rapid, dignified emergency response coupled with proactive disaster preparedness initiatives.
              </p>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-red-500 mr-2 mt-1"></i>
                  <span>Emergency relief distribution</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-red-500 mr-2 mt-1"></i>
                  <span>Disaster preparedness training</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-red-500 mr-2 mt-1"></i>
                  <span>MOUs with COGTA & Provincial Disaster Centre</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-red-500 mr-2 mt-1"></i>
                  <span>Bilingual community education materials</span>
                </li>
              </ul>
            </div>

            {/* Community Upliftment */}
            <div className="bg-green-50 rounded-xl p-8">
              <div className="bg-green-500 bg-opacity-10 p-4 rounded-lg w-fit mb-4">
                <i className="fas fa-users text-4xl text-green-500"></i>
              </div>
              <h3 className="text-2xl font-inter font-bold text-neutral-900 mb-4">Community Upliftment</h3>
              <p className="text-neutral-700 mb-4">
                Building resilient, self-sustaining communities through holistic development programs.
              </p>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                  <span>Youth empowerment workshops</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                  <span>Health and hygiene education</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                  <span>Community dialogues and engagement</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                  <span>Partnership development initiatives</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ubuntu Philosophy */}
        <div className="bg-gradient-to-r from-accent to-orange-600 text-white p-8 rounded-xl mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-inter font-bold mb-4">Ubuntu: Our Guiding Principle</h2>
            <p className="text-xl mb-6 italic">
              "Ubuntu: I am because we are. A person is a person through other persons."
            </p>
            <p className="text-lg leading-relaxed">
              Ubuntu is at the heart of everything we do. This African philosophy of interconnectedness and shared humanity guides our approach to community development. We believe that true progress comes when we lift each other up, recognizing that our individual well-being is deeply connected to the well-being of our communities.
            </p>
          </div>
        </div>

        {/* Our Partners */}
        <div className="mb-20">
          <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4 text-center">Our Partners</h2>
          <p className="text-xl text-neutral-700 text-center max-w-3xl mx-auto mb-12">
            We are proud to collaborate with organizations that share our commitment to community development and disaster relief
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <img 
                src={cogtaLogo} 
                alt="COGTA - Department: Cooperative Governance and Traditional Affairs, Province of KwaZulu-Natal" 
                className="w-full h-32 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-neutral-900 text-center">COGTA KZN</h3>
              <p className="text-sm text-neutral-700 text-center mt-2">Department of Cooperative Governance and Traditional Affairs</p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
              <img 
                src={michaelhouseLogo} 
                alt="Michaelhouse School" 
                className="w-full h-32 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-neutral-900 text-center">Michaelhouse School</h3>
              <p className="text-sm text-neutral-700 text-center mt-2">Community Partnership Programme</p>
            </div>
          </div>
        </div>

        {/* Trust & Transparency */}
        <div className="bg-neutral-50 rounded-xl p-8 mb-20">
          <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-6 text-center">Trust & Transparency</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Registration Details</h3>
              <div className="space-y-3 text-neutral-700">
                <p><strong>Registration Name:</strong> Global Disaster Relief Foundation NPC</p>
                <p><strong>Registration Number:</strong> 2019/130328/08</p>
                <p><strong>PBO Number:</strong> 930065767</p>
                <p><strong>Section 18A Status:</strong> Approved Tax-Exempt Organization</p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Contact Details</h3>
              <div className="space-y-3 text-neutral-700">
                <p className="flex items-center">
                  <i className="fas fa-map-marker-alt text-primary mr-2"></i>
                  23 Morling Street, Howick, KwaZulu-Natal
                </p>
                <p className="flex items-center">
                  <i className="fas fa-phone text-primary mr-2"></i>
                  033 004 0058
                </p>
                <p className="flex items-center">
                  <i className="fas fa-envelope text-primary mr-2"></i>
                  office@gdrf.co.za
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-xl">
          <h3 className="text-2xl font-inter font-semibold mb-6 text-center">Our Impact</h3>
          <div className="grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">400+</div>
              <div className="text-sm opacity-90">Students Supported</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10+</div>
              <div className="text-sm opacity-90">Emergency Responses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
