import { useState } from 'react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // GDRF campaign and fundraiser images
  const galleryImages = [
    {
      id: 1,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.00 (2)_1750727671097.jpeg",
      title: "Community Engagement Program",
      category: "Community Upliftment",
      description: "GDRF team engaging with community members during outreach program"
    },
    {
      id: 2,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.02 (1)_1750727763798.jpeg",
      title: "Youth Workshop Session",
      category: "Skills Development",
      description: "Young people participating in educational workshop activities"
    },
    {
      id: 3,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.03 (2)_1750727763798.jpeg",
      title: "Community Clean-up Initiative",
      category: "Community Upliftment",
      description: "Volunteers working together to improve community living environments"
    },
    {
      id: 4,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.05_1750727763799.jpeg",
      title: "Educational Support Program",
      category: "Skills Development",
      description: "Supporting educational initiatives in local communities"
    },
    {
      id: 5,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.06_1750727763799.jpeg",
      title: "Disaster Preparedness Training",
      category: "Disaster Preparedness",
      description: "Training community members on disaster response and preparedness"
    },
    {
      id: 6,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.07_1750727763799.jpeg",
      title: "Community Dialogue Session",
      category: "Community Upliftment",
      description: "Facilitating important conversations within the community"
    },
    {
      id: 7,
      src: "/attached_assets/WhatsApp Image 2025-06-18 at 03.09.08 (1)_1750727763800.jpeg",
      title: "Fundraising Campaign Event",
      category: "Fundraising",
      description: "GDRF fundraising event bringing community together for a common cause"
    },
    {
      id: 8,
      src: "/attached_assets/Charity Golf Day 2024_1755604886138.jpeg",
      title: "Charity Golf Day 2024",
      category: "Fundraising",
      description: "Official banner and branding for GDRF's Charity Golf Day 2024 fundraising event"
    },
    {
      id: 9,
      src: "/attached_assets/WhatsApp Image 2025-08-19 at 13.48.24_1755604479590.jpeg",
      title: "Charity Golf Day 2024 - Event Activities",
      category: "Fundraising",
      description: "Participants enjoying activities during GDRF's Charity Golf Day 2024"
    },
    {
      id: 10,
      src: "/attached_assets/WhatsApp Image 2025-08-19 at 13.48.25_1755604479590.jpeg",
      title: "Charity Golf Day 2024 - Team Participation",
      category: "Fundraising",
      description: "Teams participating in the Charity Golf Day 2024 fundraising event"
    },
    {
      id: 11,
      src: "/attached_assets/WhatsApp Image 2025-08-19 at 13.48.27_1755604479591.jpeg",
      title: "Charity Golf Day 2024 - Community Gathering",
      category: "Fundraising",
      description: "Community members gathered for the Charity Golf Day 2024 event"
    },
    {
      id: 12,
      src: "/attached_assets/WhatsApp Image 2025-08-19 .at 13.48.28_1755604479581.jpeg",
      title: "Charity Golf Day 2024 - Event Coordination",
      category: "Fundraising",
      description: "Event coordination and setup for Charity Golf Day 2024"
    },
    {
      id: 13,
      src: "/attached_assets/WhatsApp Image 2025-08-19 at 13.48.28_1755604479592.jpeg",
      title: "Charity Golf Day 2024 - Participants",
      category: "Fundraising",
      description: "Participants at the Charity Golf Day 2024 fundraising event"
    },
    {
      id: 14,
      src: "/attached_assets/WhatsApp Image 2025-08-19 at 13.48.29_1755604479592.jpeg",
      title: "Charity Golf Day 2024 - Main Event",
      category: "Fundraising",
      description: "Main activities during the Charity Golf Day 2024 event"
    },
    {
      id: 15,
      src: "/attached_assets/WhatsApp. Image 2025-08-19 at 13.48.29_1755604479597.jpeg",
      title: "Charity Golf Day 2024 - Success Celebration",
      category: "Fundraising",
      description: "Celebrating the success of Charity Golf Day 2024 fundraising event"
    },
    {
      id: 16,
      src: "/attached_assets/WhatsApp Image 2025-08-19: at 13.48.30_1755604479593.jpeg",
      title: "Charity Golf Day 2024 - Community Support",
      category: "Fundraising",
      description: "Community support and partnerships at Charity Golf Day 2024"
    },
    {
      id: 17,
      src: "/attached_assets/WhatsApp Imxage 2025-08-19 at 13.48.30_1755604479595.jpeg",
      title: "Charity Golf Day 2024 - Team Collaboration",
      category: "Fundraising",
      description: "Team collaboration during the Charity Golf Day 2024 event"
    },
    {
      id: 18,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.08.59_1755685314966.jpeg",
      title: "Nelson Mandela Day 2025 - Capture Site Partnership",
      category: "Community Upliftment",
      description: "GDRF partnership with Nelson Mandela Capture Site on July 18th Mandela Day"
    },
    {
      id: 19,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.09.00_1755685314969.jpeg",
      title: "Nelson Mandela Day 2025 - Educational Program",
      category: "Community Upliftment",
      description: "Interactive educational program about Nelson Mandela's legacy and Ubuntu values"
    },
    {
      id: 20,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.09.00 (1)_1755685314968.jpeg",
      title: "Nelson Mandela Day 2025 - School Learners",
      category: "Community Upliftment",
      description: "Learners from Asithuthuke and Shea O'Connor Combined Schools participating in Mandela Day"
    },
    {
      id: 21,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.09.01_1755685314970.jpeg",
      title: "Nelson Mandela Day 2025 - Community Garden",
      category: "Community Upliftment",
      description: "Planting vegetable garden as tribute to Mandela's sustainability values"
    },
    {
      id: 22,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.09.02 (1)_1755685314970.jpeg",
      title: "Nelson Mandela Day 2025 - Democracy Discussion",
      category: "Community Upliftment",
      description: "Youth engaging in discussions about democracy and Ubuntu principles"
    },
    {
      id: 23,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.17.11_1755685423415.jpeg",
      title: "Nelson Mandela Day 2025 - Owethu Waste Group Partnership",
      category: "Community Upliftment",
      description: "July 19th partnership with Owethu Waste Group for Ekujabuleni Children's Home donation"
    },
    {
      id: 24,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.17.11 (1)_1755685423411.jpeg",
      title: "Nelson Mandela Day 2025 - Snack Pack Distribution",
      category: "Community Upliftment",
      description: "Preparing and distributing 80 snack packs for Ekujabuleni Children's Home"
    },
    {
      id: 25,
      src: "/attached_assets/WhatsApp Image 2025-08-20 at 12.17.12_1755685423415.jpeg",
      title: "Nelson Mandela Day 2025 - Community Outreach",
      category: "Community Upliftment",
      description: "GDRF team continuing Mandela Month outreach despite challenges from recent fire"
    }
  ];

  const categories = ["All", "Community Upliftment", "Skills Development", "Disaster Preparedness", "Fundraising"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Gallery</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            Explore our campaigns, fundraisers, and community initiatives through these moments captured in our journey of empowering communities.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-neutral-900 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-xl shadow-md overflow-hidden card-hover cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    {image.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-inter font-semibold text-neutral-900 mb-2">
                  {image.title}
                </h3>
                <p className="text-neutral-900 text-sm">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <i className="fas fa-images text-4xl text-gray-400 mb-4"></i>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">No images found</h3>
            <p className="text-neutral-900">No images available for the selected category.</p>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage}
                alt="Gallery image"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}