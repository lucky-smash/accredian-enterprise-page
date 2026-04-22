export default function Domain() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Domain Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Technology</h3>
            <p className="text-gray-600">Expertise in the latest technologies.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Consulting</h3>
            <p className="text-gray-600">Strategic consulting services.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Innovation</h3>
            <p className="text-gray-600">Driving innovation in your business.</p>
          </div>
        </div>
      </div>
    </section>
  );
}