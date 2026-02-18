import React from 'react';
import { locations } from '@/lib/data';

const LocationsPage = () => {
  return (
    <div className="min-h-screen bg-[#fffbf2]">
      <header className="relative pt-32 pb-16 px-4 sm:px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full z-0 opacity-10 pointer-events-none">
          <img
            alt="Background pattern"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmPDzjRqhI5aAf6Zq0BfkSkDYDzG0gk4LTxOVc4dDaoYpnlA2ah5Cxoj2OIhzIBLYXpLcvp5DwG7HKiTzMhFt_znaLjBPxjLFwouZLMkJcGuS3TgBkFNRxCY-Y2RaJOJM3ON888fDNSCrFbPCmN93zVumksetEhxjDCwT2s3LuNBNmgkQN-vlv8E2-yR-TEQ8vMGNaxXTJG0jYUFVRr7DQqPDw7FOum7xCPnUmaC4rZshcdXRe8MEPL4p4hfCYEuBqeabGZckKTz0"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-[#f59e0b] font-['Playfair_Display'] italic text-lg sm:text-xl mb-2 block">
            Visit Us Today
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Our <span className="text-[#f59e0b]">Locations</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Experience the authentic taste of InfidDod's signature Biryani at a location near you. Warm ambiance and unforgettable flavors await across the city.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
          {locations.map((location) => (
            <div
              key={location.id}
              className="bg-white rounded-2xl overflow-hidden shadow-soft border border-gray-100 transition-all hover:shadow-xl group"
            >
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {location.features?.map((feature, index) => (
                  <div
                    key={index}
                    className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md ${
                      feature === 'Flagship' ? 'bg-[#f59e0b]' :
                      feature === 'Outdoor Seating' ? 'bg-green-600' :
                      feature === 'Sea View' ? 'bg-blue-600' : 'bg-gray-600'
                    }`}
                  >
                    {feature}
                  </div>
                ))}
              </div>

              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex justify-between items-start mb-3 sm:mb-4">
                  <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-gray-900">
                    {location.name}
                  </h2>
                  <span className="material-icons-outlined text-[#f59e0b] text-2xl sm:text-3xl">
                    {location.hasOutdoor ? 'deck' : location.hasSeaView ? 'water' : 'storefront'}
                  </span>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <span className="material-icons-outlined text-[#f59e0b] text-lg sm:text-xl mt-1">location_on</span>
                    <p className="text-gray-600 text-xs sm:text-sm">{location.address}</p>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="material-icons-outlined text-[#f59e0b] text-lg sm:text-xl">call</span>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium">{location.phone}</p>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <span className="material-icons-outlined text-[#f59e0b] text-lg sm:text-xl mt-1">schedule</span>
                    <div className="text-xs sm:text-sm text-gray-600">
                      {location.hours.monThu && (
                        <p><span className="font-semibold text-gray-900">Mon - Thu:</span> {location.hours.monThu}</p>
                      )}
                      {location.hours.friSun && (
                        <p><span className="font-semibold text-gray-900">Fri - Sun:</span> {location.hours.friSun}</p>
                      )}
                      {location.hours.daily && (
                        <p><span className="font-semibold text-gray-900">Daily:</span> {location.hours.daily}</p>
                      )}
                      {location.hours.special && (
                        <p className="text-[#f59e0b] text-xs mt-1">*{location.hours.special}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="map-container rounded-xl overflow-hidden border border-gray-200 h-36 sm:h-40 md:h-48 mb-4 sm:mb-6">
                  <iframe
                    src={location.mapSrc}
                    className="w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>

                <a
                  href="#"
                  className="block w-full text-center bg-gray-900 text-white py-2.5 sm:py-3 rounded-xl font-bold hover:bg-[#f59e0b] transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  Get Directions
                  <span className="material-icons-outlined text-sm">arrow_outward</span>
                </a>
              </div>
            </div>
          ))}

          <div className="bg-gray-100 rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 flex flex-col justify-center items-center p-6 sm:p-8 md:p-12 text-center h-auto min-h-[300px] sm:min-h-[350px] md:min-h-[400px] relative">
            <div className="absolute inset-0 opacity-10 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUs1izh0ZHxfz_h10nqdAczCVt830jjHkTdfmERcmmluWYDboLo0wqBuFB26k31XFZ_-lAB7_Wm7DDorB_y20XOci4-GrYUnFoq-IKvoQDWmGUYJjWrjT1PKaOvcnsmuL9f5EgOVk2G0_KZplaUgpzAGtPBVgINKkU-3vc66XeImB79y9YMcNAocFKXZI9Csm2tlolR9oAVMWGu-9GbWJvJ0N--R0ZSAWTPFluTkiVKDPnIH_DNBO1Hz5v1xeSWQmAreOPb0u1QKo')] bg-cover"></div>
            
            <div className="bg-[#f59e0b]/20 p-4 sm:p-5 md:p-6 rounded-full mb-4 sm:mb-6">
              <span className="material-icons-outlined text-[#f59e0b] text-3xl sm:text-4xl md:text-5xl">construction</span>
            </div>
            
            <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
              North Hills
            </h3>
            <p className="text-gray-500 mb-3 sm:mb-4 text-sm sm:text-base">Opening Summer 2024</p>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xs mx-auto">
              We are bringing our famous Biryani to the northern suburbs. Stay tuned for updates!
            </p>
            
            <button className="mt-6 sm:mt-8 text-[#f59e0b] font-bold hover:text-gray-900 transition-colors text-xs sm:text-sm uppercase tracking-wide">
              Notify Me
            </button>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden mt-8 sm:mt-12">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#f59e0b] to-yellow-500"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#f59e0b] font-['Playfair_Display'] italic text-base sm:text-lg mb-2 block">
            Can't make it to us?
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Order Online for Delivery
          </h2>
          <p className="text-gray-300 mb-6 sm:mb-8 max-w-xl mx-auto text-sm sm:text-base">
            Enjoy InfidDod's flavors in the comfort of your home. We deliver within a 10-mile radius of all our locations.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button className="bg-[#f59e0b] hover:bg-white hover:text-gray-900 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold transition-all shadow-lg transform hover:-translate-y-1 text-sm sm:text-base">
              Order Now
            </button>
            <button className="bg-transparent border border-gray-500 hover:border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold transition-all text-sm sm:text-base">
              Download App
            </button>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-48 sm:w-64 h-48 sm:h-64 bg-[#f59e0b]/10 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
};

export default LocationsPage;