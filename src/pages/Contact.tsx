import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Section, Heading } from "../components/Section";
import { ContactForm } from "../components/ContactForm";
import { ContactFormData } from "../types";

export const Contact: React.FC = () => {
  const handleFormSubmit = async (data: ContactFormData) => {
    console.log("Contact form submitted:", data);
    // Here you would typically send the data to your backend
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "info@elezorne.com",
      href: "mailto:info@elezorne.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (234) 567-890",
      href: "tel:+1234567890",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "Chat with us",
      href: "https://wa.me/1234567890",
    },
    {
      icon: MapPin,
      title: "Address",
      value: "[Your City, Country]",
      href: "#",
    },
  ];

  const hours = [
    { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
    { day: "Saturday", time: "10:00 AM - 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Section bgColor="blue" className="min-h-[300px] flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Heading level="h1" centered>
            Get in Touch
          </Heading>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Have questions about our services? We'd love to hear from you. Reach
            out and let's start a conversation about optimizing your business.
          </p>
        </motion.div>
      </Section>

      {/* Contact Methods */}
      <Section bgColor="white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors duration-300 text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <method.icon className="w-10 h-10 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-2">
                {method.title}
              </h3>
              <p className="text-gray-600 hover:text-blue-600 transition-colors">
                {method.value}
              </p>
            </motion.a>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h2>
            <ContactForm onSubmit={handleFormSubmit} />
          </motion.div>

          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-600" />
                Business Hours
              </h3>

              <ul className="space-y-4 mb-8">
                {hours.map((hour, index) => (
                  <li key={index} className="border-b border-blue-200 pb-3">
                    <p className="font-semibold text-gray-900">
                      {hour.day}
                    </p>
                    <p className="text-gray-700">{hour.time}</p>
                  </li>
                ))}
              </ul>

              <div className="bg-white p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Quick Response Times
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Email responses within 24 hours</li>
                  <li>✓ Phone support during business hours</li>
                  <li>✓ Emergency contact available for clients</li>
                </ul>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-gray-200 rounded-xl h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600 font-semibold">
                  [Map/Location to be added]
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section bgColor="gray">
        <div className="mb-16">
          <Heading level="h2" centered>
            Frequently Asked Questions
          </Heading>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              question: "How long does a typical project take?",
              answer:
                "Project timelines vary based on scope and complexity. Most engagements range from 3-12 months. We'll provide a detailed timeline after our initial consultation.",
            },
            {
              question: "What is included in a demo?",
              answer:
                "Our demo covers how our solutions address your specific challenges, implementation approach, expected timeline, and pricing. We'll also answer all your questions.",
            },
            {
              question: "Do you work with businesses of all sizes?",
              answer:
                "Yes, we work with organizations ranging from mid-market companies to large enterprises across various industries.",
            },
            {
              question: "What support do you provide after implementation?",
              answer:
                "We provide ongoing training, optimization support, and maintenance to ensure your solutions continue delivering value.",
            },
          ].map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-lg border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};
