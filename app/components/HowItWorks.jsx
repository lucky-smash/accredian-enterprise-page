export default function HowItWorks() {
  const deliverySteps = [
    {
      number: '1',
      title: 'Skill Gap Analysis',
      description: 'Assess team skill gaps and developmental needs.',
    },
    {
      number: '2',
      title: 'Customized Training Plan',
      description: 'Create a tailored roadmap addressing organizational goals.',
    },
    {
      number: '3',
      title: 'Flexible Program Delivery',
      description: 'Deliver adaptable programs aligned with industry and organizational needs.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* How It Works Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          
          {/* Delivery Steps Cards */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center mb-4">How We <span className="text-blue-600">Deliver Results</span> That Matter?</h3>
            <p className="text-center text-gray-600 mb-12">A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span></p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {deliverySteps.map((step) => (
                <div key={step.number} className="bg-white rounded-lg p-6 border border-blue-200 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded flex items-center justify-center font-bold mr-3">
                      {step.number}
                    </div>
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg">📊</div>
                  </div>
                  <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
