import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";

export default function Home() {
  const { data: featuredPost } = useQuery<BlogPost>({
    queryKey: ["/api/blog/featured"],
  });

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
            Bringing Hope to<br />
            <span className="text-accent">Communities in Need</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            Global Disaster Relief Foundation empowers communities through education, emergency response, and sustainable development programs across South Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#donate"
              className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                alert("Donation and CSI partnership opportunities available. Support our Computer Centre and community programs.");
              }}
            >
              Support Our Work
            </a>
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
            <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Our Impact Areas</h2>
            <p className="text-xl text-neutral-900 max-w-3xl mx-auto">We focus on four key areas to create lasting change in communities across South Africa, including our innovative Computer Centre initiative.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Education */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Children in educational program"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-secondary bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-graduation-cap text-2xl text-secondary"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Education</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Empowering young minds through field trips, scholarships, and school rebuilding projects.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Educational field trips</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Scholarship programs</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>School infrastructure</li>
                </ul>
              </div>
            </div>

            {/* Computer Centre */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Computer centre digital literacy"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-500 bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-computer text-2xl text-blue-500"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Computer Centre</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Digital literacy and computer skills training for community empowerment and job readiness.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Digital literacy training</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Computer skills programs</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Job preparation courses</li>
                </ul>
              </div>
            </div>

            {/* Disaster Relief */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Disaster relief emergency response"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-hands-helping text-2xl text-primary"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Disaster Relief</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Rapid emergency response, aid distribution, and temporary shelter provision during crises.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Emergency response</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Aid distribution</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Temporary shelters</li>
                </ul>
              </div>
            </div>

            {/* Community Upliftment */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Community development project"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-accent bg-opacity-10 p-3 rounded-lg mr-4">
                    <i className="fas fa-users text-2xl text-accent"></i>
                  </div>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900">Community Upliftment</h3>
                </div>
                <p className="text-neutral-900 mb-4 text-sm">Building sustainable livelihoods through skills development and economic empowerment.</p>
                <ul className="text-sm text-neutral-900 space-y-1">
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Livelihood programs</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Health facilities</li>
                  <li className="flex items-center"><i className="fas fa-check text-secondary mr-2"></i>Skills empowerment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Post Section */}
      {featuredPost && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Latest Update</h2>
              <p className="text-xl text-neutral-900 max-w-3xl mx-auto">Stay informed about our ongoing projects and impact stories.</p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
              {featuredPost.imageUrl && (
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.title}
                  className="w-full h-64 object-cover"
                />
              )}
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">Featured</span>
                  <span className="text-neutral-900 text-sm ml-4">
                    {new Date(featuredPost.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <h3 className="text-3xl font-inter font-bold text-neutral-900 mb-4">{featuredPost.title}</h3>
                <p className="text-neutral-900 mb-6 text-lg">{featuredPost.excerpt}</p>
                <Link
                  href="/blog"
                  className="text-primary hover:text-blue-700 font-semibold inline-flex items-center"
                >
                  Read Full Update <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
