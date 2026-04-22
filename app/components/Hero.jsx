import React from 'react'

function Hero() {
  const stats = [
    {
      number: '10K+',
      description: 'Professionals Trained For Exceptional Career Success',
    },
    {
      number: '200+',
      description: 'Sessions Delivered With Unmatched Learning Excellence',
    },
    {
      number: '5K+',
      description: 'Active Learners Engaged In Dynamic Courses',
    },
  ];

  return (
    <>
      <section id="home" className="w-full py-10 bg-white scroll-mt-20">
      
      {/* container */}
      <div className="max-w-8xl mx-auto px-4">
        
        {/* card */}
        <div className="rounded-2xl p-10 flex items-center justify-between">
          
          {/* LEFT */}
          <div className="max-w-lg">
            <h1 className="text-4xl font-bold mb-4">
              Next-Gen <span className="text-blue-500">Expertise</span><br />
              For Your <span className="text-blue-500">Enterprise</span>
            </h1>

            <p className="text-gray-600 mb-6">
              Cultivate high-performance teams through expert learning.
            </p>

            <button className="bg-blue-500 text-white px-6 py-2 rounded-md">
              Enquire Now
            </button>
          </div>

          {/* RIGHT */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp"
              alt="headerImage"
              className="w-[80%] max-w-[420px] max-h-[420px] object-contain sm:w-full sm:max-w-[520px]"
            />
          </div>

        </div>
      </div>
    </section>

    {/* Track Record Section */}
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-2">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="text-gray-600 text-lg">The Numbers Behind <span className="text-blue-600">Our Success</span></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 text-center">
              <div className="inline-block bg-blue-100 rounded-full px-6 py-3 mb-4">
                <h3 className="text-3xl font-bold text-blue-600">{stat.number}</h3>
              </div>
              <p className="text-gray-700 font-medium">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
export default Hero;
