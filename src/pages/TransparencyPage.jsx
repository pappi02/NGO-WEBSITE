import React from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import ImpactCounter from '../components/ImpactCounter';


const TransparencyPage = () => {
  const financialReports = [
    { year: 2024, title: 'Annual Report 2024', size: '2.4 MB' },
    { year: 2023, title: 'Annual Report 2023', size: '2.1 MB' },
    { year: 2022, title: 'Annual Report 2022', size: '1.8 MB' },
    { year: 2021, title: 'Annual Report 2021', size: '1.5 MB' },
  ];

  const governanceStructure = [
    { name: 'Board of Directors', members: 8, meetings: 'Quarterly' },
    { name: 'Executive Committee', members: 5, meetings: 'Monthly' },
    { name: 'Audit Committee', members: 3, meetings: 'Quarterly' },
    { name: 'Program Committee', members: 6, meetings: 'Bi-monthly' },
  ];

  const donorAcknowledgements = [
    { name: 'Global Impact Foundation', amount: 'KES 500,000', type: 'Platinum Donor' },
    { name: 'Community Trust Fund', amount: 'KES 250,000', type: 'Gold Donor' },
    { name: 'Individual Donors', amount: 'KES 150,000+', type: 'Silver Circle' },
    { name: 'Corporate Partners', amount: 'KES 100,000', type: 'Bronze Partners' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroBanner 
        title="Transparency & Accountability" 
        subtitle="Building trust through open communication and responsible stewardship"
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3"
      />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Financial Reports Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Financial Reports</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {financialReports.map((report) => (
              <div key={report.year} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{report.title}</h3>
                    <p className="text-gray-600">PDF Document • {report.size}</p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Governance Structure */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Governance Structure</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {governanceStructure.map((structure) => (
              <div key={structure.name} className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{structure.name}</h3>
                <p className="text-gray-600">{structure.members} Members</p>
                <p className="text-gray-600">Meets {structure.meetings}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Impact Stats */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Impact</h2>
          <ImpactCounter />
        </section>

        {/* Donor Acknowledgements */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Donor Acknowledgements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {donorAcknowledgements.map((donor) => (
              <div key={donor.name} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-900">{donor.name}</h3>
                <p className="text-2xl font-bold text-blue-600">{donor.amount}</p>
                <p className="text-gray-600">{donor.type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Support */}
        <section className="bg-blue-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions or Concerns?</h2>
          <p className="text-gray-700 mb-4">
            We're committed to transparency. If you have any questions about our financials, 
            governance, or operations, please don't hesitate to reach out.
          </p>
          <Link to="/contact" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">
            Contact Us
          </Link>
        </section>
      </div>

      
    </div>
  );
};

export default TransparencyPage;
