export default function Newsletters() {
  const newsletters = [
    {
      id: 4,
      title: "January 2026 Newsletter",
      subtitle: "Community Support, Events & What's Ahead",
      date: "January 2026",
      description: "As we start the new year, we share updates on community support efforts, upcoming events, and exciting news about our new premises. We continue to stand with families during difficult moments and strengthen our disaster preparedness work.",
      pdfUrl: "/attached_assets/GDRF-Newsletter-January-2026.pdf",
      highlights: [
        "Supporting the Ngubane family after devastating house fire in Ezinketheni",
        "Golf Day postponement - new dates to be announced",
        "New premises expected to be fully operational by end of February",
        "Disaster Risk & Vulnerability Workshop attendance (27-29 January 2026)",
        "Continued disaster preparedness collaboration with uMgungundlovu District Municipality"
      ]
    },
    {
      id: 3,
      title: "Nov-Dec 2025 Festive Newsletter",
      subtitle: "A Message of Gratitude and Hope for the Festive Season",
      date: "December 2025",
      description: "As we close out 2025, we extend our gratitude to partners, donors, and volunteers. November and December brought recovery, service, and renewed hope through Giving Tuesday hygiene pack donations, disaster relief efforts, and preparations for our new premises.",
      pdfUrl: "/attached_assets/GDRF-Newsletter-Nov-Dec-2025.pdf",
      highlights: [
        "Giving Tuesday 2025: 30 hygiene packs donated to Isibonelo High School",
        "Office furniture donation from Old Mutual Foundation",
        "Generous contributions from Michaelhouse Community Partnerships",
        "Moving to new premises at 23 Morling Street in 2026",
        "Second Annual GDRF Golf Day: 13 February 2026 at Maritzburg Golf Club",
        "New social media pages: Instagram @gdrf_npc, Facebook: Global Disaster Relief Foundation"
      ]
    },
    {
      id: 2,
      title: "September 2025 Newsletter",
      subtitle: "Serving the KwaZulu-Natal Midlands with Compassion and Action",
      date: "September 2025",
      description: "September showcased the power of community collaboration through the Morling Street clean-up, disaster relief exhibitions, and climate change workshops. We continue building resilience through partnerships and preparation.",
      pdfUrl: "/attached_assets/GDRF September Newsletter_1759919971590.pdf",
      highlights: [
        "Morling Street Clean-Up with Michaelhouse and community volunteers",
        "Mzumbe Exhibition with Department of Sports, Arts and Culture",
        "Climate Change Workshop with Eskom and SA Red Cross",
        "Material donations from Build It Howick for disaster relief",
        "Golf Day rescheduled to 13 February 2026"
      ]
    },
    {
      id: 1,
      title: "July 2025 Newsletter",
      subtitle: "A Challenging Month - Fire at 23 Morling Street",
      date: "July 2025",
      description: "GDRF faces challenges after a fire at our Morling Street premises but continues Mandela Month activities and remains committed to rebuilding our Computer Centre initiative.",
      pdfUrl: "/attached_assets/July 2025 Newsletter_1755597623832.pdf",
      highlights: [
        "Fire incident at 23 Morling Street",
        "Mandela Month activities and partnerships",
        "Computer Centre update",
        "Community resilience initiatives"
      ]
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">GDRF Newsletters</h1>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Stay updated with our latest news, programs, and community impact through our monthly newsletters.
          </p>
        </div>

        <div className="grid gap-8">
          {newsletters.map((newsletter) => (
            <div key={newsletter.id} className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 border border-blue-100">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4">
                      <i className="fas fa-newspaper text-2xl text-primary"></i>
                    </div>
                    <div>
                      <h2 className="text-2xl font-inter font-bold text-neutral-900">{newsletter.title}</h2>
                      <p className="text-neutral-600">{newsletter.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-neutral-700 mb-4">{newsletter.description}</p>
                  
                  <div className="mb-4">
                    <h3 className="font-semibold text-neutral-900 mb-2">Highlights:</h3>
                    <ul className="space-y-1">
                      {newsletter.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start text-neutral-700">
                          <i className="fas fa-check-circle text-secondary mr-2 mt-1"></i>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <p className="text-sm text-neutral-600">
                    <i className="fas fa-calendar mr-2"></i>
                    Published: {newsletter.date}
                  </p>
                </div>

                <div className="flex flex-col justify-center items-center">
                  <div className="bg-white p-6 rounded-lg shadow-md text-center mb-4">
                    <i className="fas fa-file-pdf text-6xl text-red-500 mb-3"></i>
                    <p className="text-sm text-neutral-600 mb-4">PDF Document</p>
                    <a
                      href={newsletter.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
                      data-testid={`button-download-newsletter-${newsletter.id}`}
                    >
                      <i className="fas fa-download mr-2"></i>
                      Download PDF
                    </a>
                  </div>
                  <a
                    href={newsletter.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-blue-700 text-sm underline"
                    data-testid={`link-view-newsletter-${newsletter.id}`}
                  >
                    View in Browser
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-inter font-bold mb-4">Stay Connected</h2>
            <p className="text-lg mb-6">
              Want to receive our newsletters directly? Follow us on social media or contact us to join our mailing list.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
                data-testid="button-contact-subscribe"
              >
                <i className="fas fa-envelope mr-2"></i>
                Contact Us
              </a>
              <div className="flex gap-4 justify-center">
                <a
                  href="https://instagram.com/gdrf_npc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-lg transition-colors"
                  title="Follow us on Instagram @gdrf_npc"
                >
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a
                  href="https://facebook.com/GlobalDisasterReliefFoundation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-lg transition-colors"
                  title="Like us on Facebook"
                >
                  <i className="fab fa-facebook-f text-xl"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
