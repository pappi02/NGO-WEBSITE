import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 font-heading">Contact Us</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">We'd love to hear from you. Reach out with any questions or to get involved.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md ">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h3>
            <form>
              <div className="mb-4 max-w-90%">
                <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Name</label>
                <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div className="mb-4 max-w-90%">
                <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Email</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div className="mb-6 max-w-90%">
                <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Message</label>
                <textarea id="message" name="message" rows="5" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"></textarea>
              </div>
              <button type="submit" className="bg-primary text-white w-full py-3 rounded-md font-semibold hover:bg-yellow-600 transition">
                Send Message
              </button>
            </form>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Location</h3>
             <div className="h-96 rounded-lg overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8!2d34.6167!3d-0.0333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2sIlungu%20Shopping%20Centre%2C%20Emuhaya%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{border:0}}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
