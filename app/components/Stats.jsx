export default function Stats() {
  return (
    <section id="stats" className="py-16 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Proven Partnerships Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-2">
              Our Proven <span className="text-blue-600">Partnerships</span>
            </h2>
            <p className="text-gray-600 text-lg">Successful Collaborations With the <span className="text-blue-600">Industry's Best</span></p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
            {[
              { name: 'Reliance', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png', className: 'w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24' },
              { name: 'HCL', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png', className: 'w-16 h-16 sm:w-24 sm:h-24 md:w-40 md:h-40' },
              { name: 'IBM', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png', className: 'w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24' },
              { name: 'CRIF', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png', className: 'w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24' },
              { name: 'ADP', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg', className: 'w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24' },
              { name: 'Bayer', url: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg', className: 'w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24' },
            ].map((partner) => (
              <div key={partner.name} className="flex items-center justify-center">
                <img src={partner.url} alt={partner.name} className={`object-contain ${partner.className}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
