import React, { useState } from "react";
import EnhancedDonation from "./EnhancedDonation";
import Swal from "sweetalert2";

const GetInvolved = () => {
  const [selectedAction, setSelectedAction] = useState(null);
  const [formData, setFormData] = useState({});

  // ✅ Google Form URLs and Entry IDs from environment variables
  const GOOGLE_FORMS = {
    volunteer: {
      url: import.meta.env.VITE_VOLUNTEER_FORM_URL,
      entries: {
        fullName: import.meta.env.VITE_VOLUNTEER_FULLNAME_ENTRY,
        email: import.meta.env.VITE_VOLUNTEER_EMAIL_ENTRY,
        phone: import.meta.env.VITE_VOLUNTEER_PHONE_ENTRY,
        skills: import.meta.env.VITE_VOLUNTEER_SKILLS_ENTRY,
      },
    },
    partner: {
      url: import.meta.env.VITE_PARTNER_FORM_URL,
      entries: {
        organization: import.meta.env.VITE_PARTNER_ORGANIZATION_ENTRY,
        contactPerson: import.meta.env.VITE_PARTNER_CONTACTPERSON_ENTRY,
        email: import.meta.env.VITE_PARTNER_EMAIL_ENTRY,
        proposal: import.meta.env.VITE_PARTNER_PROPOSAL_ENTRY,
      },
    },
    spread: {
      url: import.meta.env.VITE_SPREAD_FORM_URL,
      entries: {
        fullName: import.meta.env.VITE_SPREAD_FULLNAME_ENTRY,
        email: import.meta.env.VITE_SPREAD_EMAIL_ENTRY,
        platforms: import.meta.env.VITE_SPREAD_PLATFORMS_ENTRY,
      },
    },
  };

  const actions = [
    {
      key: "volunteer",
      title: "Volunteer",
      description:
        "Join a network of passionate individuals and dedicate your time and skills to meaningful community projects. Whether you can help once a month or every day, your effort counts.",
      icon: "i-fa6-solid-hands-helping",
      gradient: "from-green-400 via-green-500 to-green-600",
      fields: [
        { name: "fullName", label: "Full Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: false },
        { name: "skills", label: "Skills / Interests", type: "text", required: false },
      ],
    },
    {
      key: "donate",
      title: "Donate",
      description:
        "Your financial contributions help fund education, healthcare, and empowerment programs for vulnerable children and women. Even the smallest gift can change a life.",
      icon: "i-fa6-solid-heart",
      gradient: "from-pink-400 via-pink-500 to-pink-600",
    },
    {
      key: "partner",
      title: "Partner With Us",
      description:
        "Collaborate as a corporate sponsor, NGO, or institutional partner to maximize impact and bring sustainable change to entire communities.",
      icon: "i-fa6-solid-handshake",
      gradient: "from-blue-400 via-blue-500 to-blue-600",
      fields: [
        { name: "organization", label: "Organization Name", type: "text", required: true },
        { name: "contactPerson", label: "Contact Person", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "proposal", label: "Proposal / Collaboration Idea", type: "textarea", required: true },
      ],
    },
    {
      key: "spread",
      title: "Spread the Word",
      description:
        "Share our mission with your network and help us reach more supporters. Your voice is powerful—use it to inspire others.",
      icon: "i-fa6-solid-bullhorn",
      gradient: "from-yellow-400 via-orange-500 to-red-500",
      fields: [
        { name: "fullName", label: "Your Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "platforms", label: "Preferred Platforms", type: "checkboxes", options: ["Facebook", "Instagram", "Twitter"], required: false },
      ],
    },
  ];

  const closeModal = () => {
    setSelectedAction(null);
    setFormData({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedAction) return;
    const googleForm = GOOGLE_FORMS[selectedAction.key];
    if (!googleForm) return;

    // Validate required fields
    const requiredFields = selectedAction.fields?.filter(field => field.required) || [];
    for (let field of requiredFields) {
      if (!formData[field.name] || formData[field.name].trim() === "") {
        Swal.fire({
          icon: "warning",
          title: "Missing Field",
          text: `Please fill in the required field: ${field.label}`,
          confirmButtonColor: "#3085d6",
        });
        return;
      }
    }

    const formDataGoogle = new FormData();

    for (let field in formData) {
      let value = formData[field];
      if (Array.isArray(value)) {
        value.forEach(v => formDataGoogle.append(googleForm.entries[field], v));
      } else if (googleForm.entries[field]) {
        formDataGoogle.append(googleForm.entries[field], value);
      }
    }

    try {
      await fetch(googleForm.url, {
        method: "POST",
        body: formDataGoogle,
        mode: "no-cors",
      });

      // 🎨 Modern SweetAlert2 Success Messages
      if (selectedAction.key === "volunteer") {
        Swal.fire({
          icon: "success",
          title: "Thank You for Volunteering! 💚",
          text: "Your details have been received. Our team will reach out soon to get you started on making an impact!",
          confirmButtonColor: "#16a34a",
        });
      } else if (selectedAction.key === "partner") {
        Swal.fire({
          icon: "success",
          title: "Partnership Request Received 🤝",
          text: "Thank you for showing interest in partnering with us. We'll carefully review your proposal and respond soon.",
          confirmButtonColor: "#2563eb",
        });
      } else if (selectedAction.key === "spread") {
        Swal.fire({
          icon: "success",
          title: "You're a Changemaker! 📢",
          text: "Thanks for pledging to spread the word. Together we can inspire more people to join the mission!",
          confirmButtonColor: "#f59e0b",
        });
      }

      closeModal();
    } catch (error) {
      console.error("Error submitting Google Form:", error);
      Swal.fire({
        icon: "error",
        title: "Oops, Something Went Wrong!",
        text: "We couldn't submit your form at the moment. Please try again or contact us directly.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <section id="get-involved" className="relative py-20 lg:py-28 bg-white dark:bg-gray-900">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white">
            Get Involved
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Your support drives our mission forward. Choose how you want to make a difference and join us in transforming lives.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {actions.map((action) => (
            <div
              key={action.key}
              onClick={() => setSelectedAction(action)}
              className="group relative bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 cursor-pointer"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${action.gradient}`}></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-white/10 to-white/5 rounded-xl mb-6">
                  <i className={`${action.icon} text-2xl text-primary`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {action.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 flex-grow mb-6">
                  {action.description}
                </p>
                <span className="text-primary font-semibold text-sm group-hover:underline">
                  Click to Get Started →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedAction && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full p-6 relative overflow-y-auto max-h-[90vh]">
            {/* Close Button */}
            <button
  onClick={closeModal}
  className="
    absolute top-4 right-4
    h-10 w-10
    flex items-center justify-center
    rounded-full 
    bg-white/80 dark:bg-gray-700/80
    text-gray-800 dark:text-gray-200
    shadow-md backdrop-blur-sm
    hover:bg-red-500 hover:text-white
    transition-all duration-300 ease-in-out 
    hover:scale-110 hover:shadow-lg
    focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2
  "
  aria-label="Close"
>
  {/* Use a fallback text if icon fails */}
  <span className="text-2xl leading-none font-bold pointer-events-none">×</span>
</button>


            {selectedAction.key === "donate" ? (
              <EnhancedDonation />
            ) : (
              <>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {selectedAction.title} Form
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {selectedAction.fields?.map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          name={field.name}
                          required={field.required}
                          value={formData[field.name] || ""}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                          }
                          className="w-90% px-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent"
                          rows="3"
                        />
                      ) : field.type === "checkboxes" ? (
                        <div className="space-y-2">
                          {field.options.map((option) => (
                            <label key={option} className="flex items-center">
                              <input
                                type="checkbox"
                                value={option}
                                checked={formData[field.name]?.includes(option) || false}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  setFormData((prev) => ({
                                    ...prev,
                                    [field.name]: prev[field.name]
                                      ? prev[field.name].includes(value)
                                        ? prev[field.name].filter((p) => p !== value)
                                        : [...prev[field.name], value]
                                      : [value],
                                  }));
                                }}
                                className="mr-2"
                              />
                              {option}
                            </label>
                          ))}
                        </div>
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          required={field.required}
                          value={formData[field.name] || ""}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                          }
                          className="w-90% px-4 py-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="w-40% bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                  >
                    Submit
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default GetInvolved;
