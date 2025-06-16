export default function About() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-6">About GDRF</h1>
            <p className="text-lg text-neutral-900 mb-6">
              Global Disaster Relief Foundation (GDRF) is a nonprofit company registered in South Africa under Section 18A of the Income Tax Act. Our mission is to educate, uplift, and provide emergency relief to communities in need.
            </p>
            <p className="text-lg text-neutral-900 mb-6">
              As a Non-profit Company (NPC) with legal personality and perpetual succession, we are committed to transparent, accountable operations that maximize impact for the communities we serve.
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
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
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

        {/* Impact Stats */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-xl">
            <h3 className="text-2xl font-inter font-semibold mb-6 text-center">Our Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">1,200+</div>
                <div className="text-sm opacity-90">Lives Touched</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">25</div>
                <div className="text-sm opacity-90">Communities Served</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">150+</div>
                <div className="text-sm opacity-90">Students Supported</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-sm opacity-90">Emergency Responses</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
