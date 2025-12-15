// Create a new file: FormDebugger.jsx
import React, { useState } from 'react';

const FormDebugger = () => {
  const [results, setResults] = useState({});

  const testForm = async (formName, url, data) => {
    console.log(`🧪 Testing ${formName}...`);
    
    const params = new URLSearchParams();
    Object.entries(data).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => params.append(key, v));
      } else {
        params.append(key, value);
      }
    });

    console.log(`📤 Sending to ${url}`);
    console.log(`📦 Data:`, Object.fromEntries(params));

    try {
      // Method 1: Fetch with no-cors
      const startTime = Date.now();
      await fetch(url, {
        method: 'POST',
        body: params,
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });
      const timeTaken = Date.now() - startTime;

      setResults(prev => ({
        ...prev,
        [formName]: {
          status: '✅ Sent (no-cors mode)',
          time: `${timeTaken}ms`,
          url: url,
          data: Object.fromEntries(params)
        }
      }));

      console.log(`✅ ${formName} sent successfully in ${timeTaken}ms`);

      // Also try to open in new tab to see response
      window.open(`${url}?${params.toString()}`, '_blank');

    } catch (error) {
      console.error(`❌ ${formName} error:`, error);
      setResults(prev => ({
        ...prev,
        [formName]: {
          status: '❌ Error',
          error: error.message,
          url: url
        }
      }));
    }
  };

  const testAllForms = () => {
    // Test Volunteer Form
    testForm('volunteer', 
      'https://docs.google.com/forms/d/e/1FAIpQLSe1ADx6okBzm4OgcD_qVwcG4fzl_NDyx6mq2QDapxkUhdjP5g/formResponse',
      {
        'entry.1904114500': 'Debug Test Volunteer',
        'entry.1815932549': 'debug@test.com',
        'entry.1500624615': '9876543210',
        'entry.1300464394': 'Debugging Skills'
      }
    );

    // Test Partner Form
    testForm('partner',
      'https://docs.google.com/forms/d/e/1FAIpQLSf_6pZZWyX10JiTO-p9c2v8PfHbB48m0BF6gxYIBq6O55pWjA/formResponse',
      {
        'entry.2048135881': 'Debug Test Org',
        'entry.789261737': 'Debug Contact',
        'entry.129119249': 'debug@test.com',
        'entry.1822425535': 'Debug partnership proposal'
      }
    );

    // Test Spread Form
    testForm('spread',
      'https://docs.google.com/forms/d/e/1FAIpQLSex7n6FEQrc2_E6C5Ft0JYMxxdjqmhAOBqEDI4Bsiq3KCZ98A/formResponse',
      {
        'entry.1359080497': 'Debug Supporter',
        'entry.515160758': 'debug@test.com',
        'entry.254397828': 'Facebook',
        'entry.254397828': 'Twitter'
      }
    );
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 my-4">
      <h3 className="text-lg font-bold mb-2">🧪 Form Debugger</h3>
      <button
        onClick={testAllForms}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Test All Forms
      </button>
      
      <div className="mt-4 space-y-2">
        {Object.entries(results).map(([formName, result]) => (
          <div key={formName} className="p-3 border rounded">
            <h4 className="font-semibold">{formName.toUpperCase()}</h4>
            <p>Status: {result.status}</p>
            {result.time && <p>Time: {result.time}</p>}
            {result.error && <p className="text-red-500">Error: {result.error}</p>}
            {result.data && (
              <details className="mt-2">
                <summary className="cursor-pointer text-sm">View Data</summary>
                <pre className="text-xs bg-gray-100 dark:bg-gray-700 p-2 mt-1 rounded overflow-auto">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormDebugger;