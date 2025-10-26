import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { config } from "../config/content";
import ContactBgImage from "../assets/images/bg3.webp";
import ContactSideVisual from "../assets/images/contactUs.webp";
import { FiMail, FiPhone } from "react-icons/fi";

const Contact = () => {
  const formRef = useRef();
  const [apiStatus, setApiStatus] = useState("");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  // Handle input change & clear individual field errors
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      const newErrors = { ...errors };
      delete newErrors[e.target.name];
      setErrors(newErrors);
    }
  };

  // Form submission with validation like dhruvatoursandtravels.com
  const sendEmail = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!values.name.trim()) newErrors.name = true;
    if (!/\S+@\S+\.\S+/.test(values.email)) newErrors.email = true;
    if (!values.message.trim()) newErrors.message = true;
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setApiStatus("sending");
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey).then(
      () => {
        setApiStatus("success");
        setValues({ name: "", email: "", message: "" });
        setTimeout(() => setApiStatus(""), 4000);
      },
      (error) => {
        setApiStatus("error");
        console.error("EmailJS Send Error:", error);
        setTimeout(() => setApiStatus(""), 4000);
      }
    );
  };

  return (
    <section
      id="contact"
      className="relative flex items-center justify-center min-h-screen py-20 overflow-hidden"
      style={{
        backgroundImage: `url(${ContactBgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
            Get in Touch
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side Image */}
          <motion.div
            className="hidden lg:flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={ContactSideVisual}
              alt="Contact Visual"
              className="rounded-3xl w-full max-w-sm h-auto object-cover shadow-2xl"
            />
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl ring-1 ring-white/10"
          >
            <div className="p-8 sm:p-10">
              <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={values.name}
                    onChange={handleChange}
                    className={`form-input-contact ${
                      errors.name ? "ring-2 ring-red-500" : "focus:ring-cyan-400"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1 pl-1">Please enter your name.</p>
                  )}
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={values.email}
                    onChange={handleChange}
                    className={`form-input-contact ${
                      errors.email ? "ring-2 ring-red-500" : "focus:ring-cyan-400"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1 pl-1">Please enter a valid email address.</p>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Your Message"
                    value={values.message}
                    onChange={handleChange}
                    className={`form-input-contact resize-none ${
                      errors.message ? "ring-2 ring-red-500" : "focus:ring-cyan-400"
                    }`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1 pl-1">Please enter a message.</p>
                  )}
                </div>

                {/* Send Button */}
                <div className="text-center pt-2">
                  <motion.button
                    type="submit"
                    className="font-semibold py-3 px-10 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-lg transition-all duration-300 disabled:opacity-50"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(76, 201, 240, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    disabled={apiStatus === "sending"}
                  >
                    {apiStatus === "sending" ? "Sending..." : "Send Message"}
                  </motion.button>
                </div>
              </form>

              {/* API Status Messages */}
              <div className="text-center mt-4 h-5">
                {apiStatus === "success" && (
                  <p className="text-green-400">Message sent successfully!</p>
                )}
                {apiStatus === "error" && (
                  <p className="text-red-400">Something went wrong. Please try again.</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
