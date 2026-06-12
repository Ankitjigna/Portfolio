import React, { useState } from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaMapMarkedAlt,
  FaPhone,
} from "react-icons/fa";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactInfo = [
    {
      id: 1,
      icon: FaEnvelope,
      title: "Email",
      value: "ankitjigna01@gmail.com",
      link: "mailto:ankitjigna01@gmail.com",
      external: false,
    },
    {
      id: 2,
      icon: FaPhone,
      title: "Phone",
      value: "+91 9956902310",
      link: "tel:+91 9956902310",
      external: false,
    },
    {
      id: 3,
      icon: FaLinkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/pal1nkit/",
      link: "https://www.linkedin.com/in/pal1nkit/",
      external: true,
    },
    {
      id: 4,
      icon: FaMapMarkedAlt,
      title: "Location",
      value: "Noida,India",
      link: "https://maps.google.com",
      external: true,
    },
    
  ];

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      // console.log(data);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      if (res.ok) {
        toast.success("Message sent successfully!", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

      <section className="py-20 bg-gray-900" id="contact">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
              Let&apos;s Connect.
            </h2>
            <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                I’m open to freelance work, collaborations, and full-time
                opportunities. Reach out through any of the options below.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.id}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon
                          size={18}
                          className="text-primary"
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h4 className="text-white font-medium text-sm">
                          {info.title}
                        </h4>
                        <a
                          href={info.link}
                          className="text-gray-400 text-sm hover:text-primary transition-colors"
                          target={info.external ? "_blank" : "_self"}
                          rel={
                            info.external ? "noopener noreferrer" : undefined
                          }
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="bg-gray-800 rounded-lg p-6">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="text-white block mb-2 text-sm font-medium"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="email"
                      className="text-white block mb-2 text-sm font-medium"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="text-white block mb-2 text-sm font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="Your message..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
