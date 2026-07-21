import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How do I book a travel package?',
      answer: 'You can book a travel package by browsing our packages page, selecting your desired destination, and clicking on the "Book Now" button. You will be guided through the booking process where you can choose dates, add travelers, and make payment securely.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy varies by package. Generally, you can cancel up to 30 days before departure for a full refund. Cancellations made 15-29 days before departure receive a 50% refund. Cancellations within 14 days of departure are non-refundable.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'Do you offer travel insurance?',
      answer: 'Yes, we offer comprehensive travel insurance that covers medical emergencies, trip cancellations, lost luggage, and other unforeseen circumstances. You can add insurance during the booking process or purchase it separately.',
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'Can I customize my travel package?',
      answer: 'Absolutely! We offer customizable packages where you can modify accommodations, activities, transportation, and duration. Contact our travel consultants to create a personalized itinerary that suits your preferences and budget.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, bank transfers, and digital payment methods like PayPal. All transactions are secured with SSL encryption for your safety.',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes, we offer special discounts for groups of 10 or more travelers. Group bookings come with additional benefits like dedicated tour guides, custom itineraries, and flexible payment options. Contact our team for group booking inquiries.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'What happens if my flight is delayed or cancelled?',
      answer: 'If your flight is delayed or cancelled, our 24/7 support team will assist you with rebooking options, alternative arrangements, or refunds as per airline policies. We continuously monitor flights to ensure minimal disruption to your travel plans.',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80'
    },
    {
      question: 'Are your tour guides certified?',
      answer: 'All our tour guides are certified professionals with extensive knowledge of local culture, history, and attractions. They undergo regular training to ensure they provide the best experience and adhere to safety standards.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Find answers to common questions about our services, booking process, policies, and more. Can't find what you're looking for? Our support team is here to help.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We've compiled the most frequently asked questions to help you plan your trip with confidence. If you need further assistance, don't hesitate to reach out.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800" alt="FAQ" className="rounded-3xl shadow-2xl object-cover h-[500px] w-full" />
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-4">
                    <img src={faq.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <span className="font-semibold text-gray-900">{faq.question}</span>
                  </div>
                  {openIndex === index ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                </button>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 pb-6 pt-2"
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
        >
          <MessageSquare className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Our support team is available 24/7 to assist you with any queries or concerns you may have.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            Contact Support
          </button>
        </motion.div>

      </div>
    </div>
  );
};
export default FAQ;
