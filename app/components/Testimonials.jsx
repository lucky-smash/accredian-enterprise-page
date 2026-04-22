export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded shadow">
            <p className="text-gray-600 mb-4">"Great service!"</p>
            <p className="font-semibold">- Client A</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <p className="text-gray-600 mb-4">"Highly recommend."</p>
            <p className="font-semibold">- Client B</p>
          </div>
        </div>
      </div>
    </section>
  );
}