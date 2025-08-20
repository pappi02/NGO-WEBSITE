import React, { useState } from 'react';
import HeroBanner from '../components/HeroBanner';

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqCategories = {
    'Donation Process': [
      {
        question: 'How do I make a donation?',
        answer: 'You can donate through our secure online portal using credit card, PayPal, or mobile money (MPesa). We also accept bank transfers and checks. Visit our Donate page for all options.'
      },
      {
        question: 'Is my donation tax-deductible?',
        answer: 'Yes! We are a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law. You will receive a donation receipt via email immediately after your contribution.'
      },
      {
        question: 'Can I donate to a specific project?',
        answer: 'Absolutely! You can choose to designate your donation to a specific program or project. Visit our Projects page to see current initiatives and select "Donate to This Project" on any project page.'
      },
      {
        question: 'How are donations used?',
        answer: '85% of donations go directly to program services, 10% to administrative costs, and 5% to fundraising efforts. We maintain transparency in our financial reporting and publish annual reports.'
      }
    ],
    'Volunteering': [
      {
        question: 'How can I volunteer?',
        answer: 'Visit our Get Involved page to see current volunteer opportunities. You can apply online by filling out our volunteer application form. We have both local and international opportunities.'
      },
      {
        question: 'What skills do I need?',
        answer: 'We welcome volunteers with diverse skills! From teaching and healthcare to marketing and IT, we have opportunities for various skill levels. Each position lists specific requirements.'
      },
      {
        question: 'Is there a minimum time commitment?',
        answer: 'Time commitments vary by role. Local volunteers can commit as little as 2-4 hours per week, while international placements typically require 2-12 weeks.'
      },
      {
        question: 'Are there any costs involved?',
        answer: 'Local volunteering is free. International placements may require volunteers to cover travel, accommodation, and meals. We provide detailed cost breakdowns upfront.'
      }
    ],
    'Partnership': [
      {
        question: 'How can my organization partner with you?',
        answer: 'We welcome partnerships with corporations, foundations, and other nonprofits. Contact our partnerships team through the Get Involved page to discuss collaboration opportunities.'
      },
      {
        question: 'What types of partnerships do you offer?',
        answer: 'We offer program partnerships, employee engagement opportunities, cause marketing campaigns, and corporate sponsorships. Each partnership is customized to mutual benefit.'
      },
      {
        question: 'Do you provide partnership reports?',
        answer: 'Yes, we provide regular impact reports, partnership updates, and recognition opportunities. Our team works closely with partners to ensure transparency and shared success.'
      }
    ],
    'General': [
      {
        question: 'Where do you work?',
        answer: 'We operate in 15 countries across Africa, Asia, and Latin America. Visit our Projects page to see specific locations and current initiatives.'
      },
      {
        question: 'How do you measure impact?',
        answer: 'We use a comprehensive monitoring and evaluation framework with both quantitative metrics and qualitative stories. Impact reports are published annually and available on our Transparency page.'
      },
      {
        question: 'How can I stay updated?',
        answer: 'Subscribe to our newsletter, follow us on social media, or visit our Blog for regular updates. We also send quarterly impact reports to our email subscribers.'
      },
      {
        question: 'How do I contact you?',
        answer: 'Visit our Contact page for all contact information, including email, phone, and office locations. We typically respond to inquiries within 24-48 hours.'
      }
    ]
  };

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroBanner 
        title="Frequently Asked Questions" 
        subtitle="Find answers to common questions about our work, donations, and how to get involved"
        backgroundImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3"
      />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        {Object.entries(faqCategories).map(([category, questions]) => (
          <section key={category} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{category}</h2>
            <div className="space-y-4">
              {questions.map((item, index) => {
                const globalIndex = Object.keys(faqCategories).indexOf(category) * 100 + index;
                return (
                  <div key={globalIndex} className="bg-white rounded-lg shadow-md">
                    <button
                      onClick={() => toggleAccordion(globalIndex)}
                      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                    >
                      <span className="text-lg font-medium text-gray-900">{item.question}</span>
                      <span className="text-2xl text-gray-500">
                        {activeIndex === globalIndex ? '−' : '+'}
                      </span>
                    </button>
                    {activeIndex === globalIndex && (
                      <div className="px-6 pb-4">
                        <p className="text-gray-700">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {/* Still have questions */}
        <section className="bg-blue-50 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-700 mb-6">
            Can't find what you're looking for? Our team is here to help!
          </p>
          <a 
            href="/contact" 
            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 inline-block"
          >
            Contact Us
          </a>
        </section>
      </div>

      
    </div>
  );
};

export default FAQPage;
