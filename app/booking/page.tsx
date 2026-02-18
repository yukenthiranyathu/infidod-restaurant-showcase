'use client';

import React, { useState } from 'react';

const BookingPage = () => {
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [selectedTime, setSelectedTime] = useState('18:00');

  const timeSlots = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'];

  return (
    <div className="min-h-screen bg-[#fffbf2] flex flex-col">
      <header className="relative bg-gray-900 py-12 sm:py-16">
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCglutVMlKmsiclFvkmfIFvs0PLTd5Wer7RTgMuUQsW6n1VRRKM8eAcfh7If4IGgrfMQKlyBVWOYa_UIPEfdfXkFrwVfzsEaeMy_sbENVh3nq4TuF9L6ziVQaVTbzaNfkhaDICylmNWasFjfX9QUzo77ePrTGF-EE8-n_qYSJP_OX2ql4KNA2OsH_C2vFHou43iUU-38JUvjLU0dQzjPG78LCR_Oi3-fskCUH1pK9gGEIExSc-2eRj2aGZufjeWFi4dK3J9HOF5Tw4"
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fffbf2]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-3 sm:mb-4">
            Reservations & Orders
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto">
            Experience the finest Biryani in town. Book your table for a memorable evening or order online for a cozy night in.
          </p>
        </div>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Booking Form */}
          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-6 md:p-8 border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[#f59e0b] rounded-full opacity-10 blur-xl"></div>
            
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="bg-[#f59e0b]/10 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                <span className="material-icons-outlined text-[#f59e0b] text-xl sm:text-2xl">table_restaurant</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-['Playfair_Display'] font-bold text-gray-900">Book a Table</h2>
                <p className="text-xs sm:text-sm text-gray-500">Reserve your spot for an unforgettable dining experience.</p>
              </div>
            </div>

            <form className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-icons-outlined text-gray-400 text-base sm:text-lg">calendar_today</span>
                    </span>
                    <input
                      type="date"
                      className="pl-9 sm:pl-10 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Guests</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-icons-outlined text-gray-400 text-base sm:text-lg">group</span>
                    </span>
                    <select className="pl-9 sm:pl-10 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5">
                      <option>2 People</option>
                      <option>3 People</option>
                      <option>4 People</option>
                      <option>5 People</option>
                      <option>6+ People</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Time</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition ${
                        selectedTime === time
                          ? 'bg-[#f59e0b] text-white shadow-md'
                          : 'border border-gray-300 text-gray-700 hover:border-[#f59e0b] hover:text-[#f59e0b]'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 mt-2 sm:mt-4">
                  Contact Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5"
                />
                <textarea
                  placeholder="Special Requests (Optional)"
                  rows={3}
                  className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-[#f59e0b] focus:ring-[#f59e0b] text-xs sm:text-sm py-2 sm:py-2.5"
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold py-3 sm:py-4 rounded-xl shadow-lg transform transition hover:-translate-y-1 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <span>Confirm Reservation</span>
                <span className="material-icons-outlined text-base sm:text-lg">check_circle</span>
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full">
            <div className="p-4 sm:p-6 md:p-8 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div className="bg-green-500/10 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                    <span className="material-icons-outlined text-green-600 text-xl sm:text-2xl">shopping_bag</span>
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-['Playfair_Display'] font-bold text-gray-900">Your Order</h2>
                    <p className="text-xs sm:text-sm text-gray-500">Delivery or Pickup</p>
                  </div>
                </div>
                <div className="flex space-x-1 sm:space-x-2 bg-gray-200 p-1 rounded-lg">
                  <button
                    onClick={() => setDeliveryType('delivery')}
                    className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition ${
                      deliveryType === 'delivery'
                        ? 'bg-white shadow-sm text-gray-900'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => setDeliveryType('pickup')}
                    className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition ${
                      deliveryType === 'pickup'
                        ? 'bg-white shadow-sm text-gray-900'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    Pickup
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-grow p-4 sm:p-6 md:p-8 overflow-y-auto max-h-[400px] sm:max-h-[500px]">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start justify-between group">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-CuIrjXE7l_cRebkGDF1HmltGWKb_In4BNQQL8Q-mjyGq23Ih-oP7m7NvEehddrbn08Wg8VqS-UbFpmNbWXpTONNHFvoPt6ichH03mwF7RhKm2qaL55qD34nQGojIHoW_kW1raDUMceNZQCAioxAucm_4IXmtLn1cr_E9fdSRKfsQnJSMdHAIOzxMYDV8Qvu3T9Wz8W7T-qeJOJ_56gLH2BUuSEB6MC7d9xQYgAIm7mj42A2R2aN6vI6I7oiD0yLr3Wf462pmqwU"
                      alt="Hyderabadi Biryani"
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shadow-sm"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#f59e0b] transition">
                        Hyderabadi Chicken Biryani
                      </h4>
                      <p className="text-xs text-gray-500 mb-2">Spicy, Double Meat</p>
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          -
                        </button>
                        <span className="font-medium text-gray-900 text-xs sm:text-sm">2</span>
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-sm sm:text-base">$28.00</span>
                </div>

                <hr className="border-gray-100" />

                <div className="flex items-start justify-between group">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWfB6ud8qdKCMXoyOfPB9q_yPPkcSW7zJ9itU0gFyhd1Zmqa6wr7MTqGmDV6O0pI2yMlG_GmBoONC-qUOL0gXsPBiK1PcD2ovytK1dfpoXdTgpC5ATg4mAtlLdvDnQNNg6Eo3CG2E3bOhrdUv6KqUvtmrqL-tnCvOMH7yFFu27gsCLhd4fv_6jFnP3jcNi723UX_s9mdHxHQqsXY0Qptj8h8t22KW8AdtYj8C6xLBUTIzRTuAG5OWLqN73Aw1njIgOlqOiehr8IDI"
                      alt="Mutton Biryani"
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shadow-sm"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#f59e0b] transition">
                        Infid Special Mutton Biryani
                      </h4>
                      <p className="text-xs text-gray-500 mb-2">Mild Spice</p>
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          -
                        </button>
                        <span className="font-medium text-gray-900 text-xs sm:text-sm">1</span>
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-sm sm:text-base">$18.50</span>
                </div>

                <hr className="border-gray-100" />

                <div className="flex items-start justify-between group">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvgkvdwkfb3zgnoxaFEYlRv5Svy9Bk1VPDioC-KPlDkdwZ1YYadRlNNSzJl97LmJUyLtHTS38xGEE3Vd-k1c6b2fVzyrpyoO9DEZ8aEcWwq64SUkwrYYRc2DXXezP5Q_WAYJ3IsL_mkiTpjdgqB1CvdeYATbaM2QvwfXgiAvEAel-379NY3ldUr2X7bBzsfCssnIk65WlHyUKE6FQ0dzjZ7iIA2IkwBcINsGaTTU70n4vU0T0faBFLXjjif-KHkoEM3fzKBBy0IhU"
                      alt="Mango Lassi"
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shadow-sm"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#f59e0b] transition">
                        Mango Lassi
                      </h4>
                      <p className="text-xs text-gray-500 mb-2">Chilled</p>
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          -
                        </button>
                        <span className="font-medium text-gray-900 text-xs sm:text-sm">2</span>
                        <button className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#f59e0b] hover:text-white transition text-xs sm:text-sm">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-sm sm:text-base">$8.00</span>
                </div>
              </div>

              <button className="mt-4 sm:mt-6 text-[#f59e0b] hover:text-[#d97706] text-xs sm:text-sm font-semibold flex items-center">
                <span className="material-icons-outlined text-base sm:text-lg mr-1">add_circle_outline</span>
                Add more items
              </button>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 md:p-8 mt-auto border-t border-gray-100">
              <div className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>$54.50</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>Tax (8%)</span>
                  <span>$4.36</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>Delivery Fee</span>
                  <span>$2.00</span>
                </div>
                <div className="border-t border-gray-200 my-2 pt-2 flex justify-between items-center">
                  <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900">Total</span>
                  <span className="text-lg sm:text-xl md:text-2xl font-bold text-[#f59e0b]">$60.86</span>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <input
                  type="text"
                  placeholder="Promo Code"
                  className="w-full bg-white border-dashed border-2 border-gray-300 rounded-lg p-2 text-center text-xs sm:text-sm mb-3 sm:mb-4 focus:border-[#f59e0b] focus:ring-[#f59e0b]"
                />
                <button className="w-full bg-gray-900 text-white font-bold py-3 sm:py-4 rounded-xl shadow-lg hover:bg-black transition flex justify-between px-4 sm:px-6 items-center group text-sm sm:text-base">
                  <span>Checkout</span>
                  <span className="material-icons-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
        <button
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="bg-[#f59e0b] text-white p-2 sm:p-3 rounded-full shadow-lg hover:scale-110 transition-transform focus:outline-none"
        >
          <span className="material-icons-outlined text-lg sm:text-xl">brightness_6</span>
        </button>
      </div>
    </div>
  );
};

export default BookingPage;