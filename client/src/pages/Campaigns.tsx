import { useEffect } from "react";
import givingTuesdayPoster from "../assets/giving-tuesday-2025-poster.jpg";

export default function Campaigns() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-inter font-bold mb-6">
            Current Campaigns
          </h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Join us in making a difference. Support our active campaigns and help us bring hope to communities in need.
          </p>
        </div>
      </section>

      {/* Active Campaigns */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-8 text-center">
            Active Campaigns
          </h2>

          {/* Giving Tuesday 2025 Campaign */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Campaign Poster */}
              <div className="bg-gray-100 flex items-center justify-center p-4">
                <img
                  src={givingTuesdayPoster}
                  alt="Giving Tuesday 2025 - Support Those in Need"
                  className="w-full h-auto object-contain max-h-[600px] md:max-h-full"
                  data-testid="img-giving-tuesday-poster"
                />
              </div>

              {/* Campaign Details */}
              <div className="p-8">
                <div className="mb-6">
                  <span className="inline-block bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    Active Campaign
                  </span>
                  <h3 className="text-3xl font-inter font-bold text-neutral-900 mb-4">
                    Giving Tuesday 2025: Hygiene Pack Initiative
                  </h3>
                  <p className="text-lg text-neutral-700 mb-4">
                    In partnership with Nomvelo Helping Hands
                  </p>
                </div>

                <div className="prose prose-lg max-w-none text-neutral-700 space-y-4">
                  <p>
                    This Giving Tuesday, the Global Disaster Relief Foundation (GDRF), in partnership with
                    Nomvelo Helping Hands (NHH), is calling on the public, partners, and supporters to help us
                    make a lasting difference in the lives of children across KwaZulu-Natal.
                  </p>

                  <p>
                    As schools close in December, many children lose access to basic hygiene facilities and
                    supplies available during the school term. To support their dignity, health, and wellbeing,
                    GDRF and Nomvelo Helping Hands will be distributing <strong>Hygiene Packs to 100 learners</strong> from
                    underprivileged backgrounds (one school in Pietermaritzburg and another in Durban).
                  </p>

                  <p>
                    Each Hygiene Pack will include essential personal care items to help children stay clean,
                    confident, and healthy during the holidays.
                  </p>

                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
                    <p className="font-semibold text-neutral-900 mb-2">Important Dates:</p>
                    <ul className="list-none space-y-1 text-neutral-700">
                      <li><strong>Donation Deadline:</strong> 28 November 2025</li>
                      <li><strong>Distribution Week:</strong> First week of December 2025</li>
                    </ul>
                  </div>

                  <p className="text-lg font-semibold text-neutral-900">
                    Your contribution, no matter how big or small, will go a long way in restoring dignity and
                    hope for a child this festive season.
                  </p>

                  <div className="bg-green-50 border-l-4 border-green-500 p-4 my-6">
                    <p className="font-semibold text-neutral-900 mb-3">How You Can Help:</p>
                    <ul className="list-disc list-inside space-y-2 text-neutral-700">
                      <li>Make a financial donation towards the purchase of hygiene items</li>
                      <li>Sponsor a full hygiene pack for one or more children</li>
                      <li>Partner with GDRF and Nomvelo Helping Hands through your organisation or community group to amplify this impact</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 my-6">
                    <p className="text-neutral-900">
                      <strong>Tax Benefits:</strong> All donations are tax-deductible, and GDRF can issue Section 18A donation receipts.
                    </p>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-xl font-semibold text-neutral-900 mb-4">To Donate or Partner With Us:</h4>
                    <div className="space-y-2 text-neutral-700">
                      <p className="flex items-center">
                        <i className="fas fa-envelope mr-3 text-primary"></i>
                        <span><strong>Email:</strong> office@gdrf.co.za or nchirwa0@gmail.com</span>
                      </p>
                      <p className="flex items-center">
                        <i className="fas fa-phone mr-3 text-primary"></i>
                        <span><strong>Call:</strong> 033 004 0058 / 063 321 2163 / 071 132 8840</span>
                      </p>
                      <p className="flex items-center">
                        <i className="fas fa-globe mr-3 text-primary"></i>
                        <span><strong>Visit:</strong> www.gdrf.co.za</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="text-center text-lg font-semibold text-primary">
                      Let's make this festive season brighter together.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-4 text-sm text-neutral-600">
                      <span className="bg-gray-100 px-3 py-1 rounded-full">#GivingTuesday</span>
                      <span className="bg-gray-100 px-3 py-1 rounded-full">#GDRFcares</span>
                      <span className="bg-gray-100 px-3 py-1 rounded-full">#NomveloHelpingHands</span>
                      <span className="bg-gray-100 px-3 py-1 rounded-full">#HygieneForDignity</span>
                      <span className="bg-gray-100 px-3 py-1 rounded-full">#CommunityImpact</span>
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <a
                      href="/donate"
                      className="inline-block bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
                      data-testid="button-donate-now"
                    >
                      Donate Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8 text-center">
            <h3 className="text-2xl font-inter font-bold mb-4">
              Want to Start Your Own Campaign with Us?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Partner with GDRF to create meaningful change in communities across South Africa.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              data-testid="link-contact-us"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
