import React, { useState } from 'react';
import { Heart, Users, Handshake, HelpCircle, ChevronDown, ChevronUp, Search, Mail, Phone } from 'lucide-react';

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = {
    'Donation Process': {
      icon: Heart,
      color: 'from-primary to-primary/80',
      questions: [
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
      ]
    },
    'Volunteering': {
      icon: Users,
      color: 'from-secondary to-secondary/80',
      questions: [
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
      ]
    },
    'Partnership': {
      icon: Handshake,
      color: 'from-accent to-accent/80',
      questions: [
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
      ]
    },
    'General': {
      icon: HelpCircle,
      color: 'from-primary to-secondary',
      questions: [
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
    }
  };

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredCategories = Object.entries(faqCategories).reduce((acc, [category, data]) => {
    if (searchTerm) {
      const filteredQuestions = data.questions.filter(item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filteredQuestions.length > 0) {
        acc[category] = { ...data, questions: filteredQuestions };
      }
    } else {
      acc[category] = data;
    }
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4">
            <HelpCircle className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 font-heading">
            Frequently Asked <span className="text-primary">Questions</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our work, donations, and how to get involved with our mission.
          </p>

          {/* Search */}
          <div className="mt-6 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {Object.entries(filteredCategories).map(([category, data], categoryIndex) => (
          <section key={category} className="mb-6">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 bg-gradient-to-br ${data.color} rounded-lg flex items-center justify-center mr-3`}>
                  <data.icon className="text-white text-lg" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white font-heading">{category}</h2>
              </div>

              <div className="space-y-2">
                {data.questions.map((item, index) => {
                  const globalIndex = categoryIndex * 100 + index;
                  return (
                    <div key={globalIndex} className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleAccordion(globalIndex)}
                        className="w-full px-4 py-3 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                      >
                        <span className="text-sm font-semibold text-gray-900 dark:text-white pr-2">{item.question}</span>
                        <div className="flex-shrink-0">
                          {activeIndex === globalIndex ? (
                            <ChevronUp className="text-primary" size={20} />
                          ) : (
                            <ChevronDown className="text-gray-500" size={20} />
                          )}
                        </div>
                      </button>
                      {activeIndex === globalIndex && (
                        <div className="px-4 pb-3 border-t border-gray-100 dark:border-gray-600">
                          <p className="text-sm text-gray-700 dark:text-gray-300 pt-2 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        {Object.keys(filteredCategories).length === 0 && searchTerm && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search terms or browse our categories above.</p>
          </div>
        )}

        {/* Still have questions */}
        <section className="bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 p-6 rounded-2xl border border-gray-200 dark:border-gray-600">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-3">
              <Mail className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Still have questions?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Can't find what you're looking for? Our team is here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-primary to-primary/90 text-white px-6 py-2 rounded-lg font-semibold hover:from-primary/90 hover:to-primary transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Mail className="mr-2" size={16} />
                Contact Us
              </a>
              <a
                href="tel:+254722383923"
                className="bg-white dark:bg-gray-800 text-primary border border-primary px-6 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Phone className="mr-2" size={16} />
                Call Now
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FAQPage;
