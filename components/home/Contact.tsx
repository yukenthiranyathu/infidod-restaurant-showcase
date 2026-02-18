import React from 'react';

const Contact = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-[#fffbf2]" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h3 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-[#f59e0b]">Contact Us</h3>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Get In Touch</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 shadow-2xl rounded-3xl overflow-hidden bg-white border border-gray-100">
          <div className="p-6 sm:p-8 lg:p-12">
            <div className="grid gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center text-[#f59e0b]">
                  <span className="material-icons-outlined">location_on</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Location</h4>
                  <p className="text-gray-500 text-xs sm:text-sm">123 Spice Route, Food District, FD 45000</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center text-[#f59e0b]">
                  <span className="material-icons-outlined">phone</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="text-gray-500 text-xs sm:text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center text-[#f59e0b]">
                  <span className="material-icons-outlined">schedule</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Opening Hours</h4>
                  <p className="text-gray-500 text-xs sm:text-sm">Mon-Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            
            <h4 className="font-['Playfair_Display'] text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Send Message</h4>
            
            <form className="space-y-3 sm:space-y-4">
              <div>
                <input
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#f59e0b] focus:border-transparent outline-none transition-all text-sm"
                  placeholder="Name"
                  type="text"
                />
              </div>
              <div>
                <input
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#f59e0b] focus:border-transparent outline-none transition-all text-sm"
                  placeholder="Email Address"
                  type="email"
                />
              </div>
              <div>
                <textarea
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#f59e0b] focus:border-transparent outline-none transition-all text-sm"
                  placeholder="Message"
                  rows={3}
                ></textarea>
              </div>
              <button
                type="button"
                className="bg-gray-900 text-white px-5 sm:px-8 py-2.5 sm:py-3 rounded-lg font-bold hover:bg-gray-700 transition-colors w-full flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Send Message
                <span className="material-icons-outlined text-sm">send</span>
              </button>
            </form>
          </div>
          
          <div className="relative min-h-[300px] sm:min-h-[350px] lg:min-h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133743831!2d-73.98773128459413!3d40.75797467932688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1634567890000!5m2!1sen!2sus"
              className="absolute inset-0 w-full h-full grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;