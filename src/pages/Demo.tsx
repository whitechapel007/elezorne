import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Clock, Users, Zap } from "lucide-react";
import { Section, Heading } from "../components/Section";
import { DemoBookingForm } from "../components/DemoBookingForm";
import { DemoBookingData } from "../types";

export const Demo: React.FC = () => {
  const handleFormSubmit = async (data: DemoBookingData) => {
    console.log("Demo booking submitted:", data);
    // Here you would typically send the data to your backend
  };

  const demoFeatures = [
    {
      icon: Zap,
      title: "Live Platform Demo",
      description:
        "See our solutions in action with a live demonstration tailored to your business",
    },
    {
      icon: Users,
      title: "Expert Consultants",
      description:
        "Connect with our experienced consultants who understand your industry",
    },
    {
      icon: Clock,
      title: "30-45 Minutes",
      description:
        "Efficient session designed to answer your questions and explore possibilities",
    },
    {
      icon: CheckCircle,
      title: "No Obligation",
      description:
        "Zero pressure. Learn about our solutions and see if we're a good fit",
    },
  ];

  const demoSteps = [
    {
      number: "1",
      title: "Schedule",
      description: "Choose a date and time that works best for you",
    },
    {
      number: "2",
      title: "Prepare",
      description:
        "We'll send you pre-demo materials and an agenda for the session",
    },
    {
      number: "3",
      title: "Connect",
      description: "Join a video call with our demo specialist",
    },
    {
      number: "4",
      title: "Explore",
      description:
        "See how our solutions can address your specific challenges",
    },
    {
      number: "5",
      title: "Discuss",
      description:
        "Review next steps and explore how we can help your organization",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Section bgColor="blue" className="min-h-[400px] flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Heading level="h1" centered>
            Schedule Your Demo Today
          </Heading>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Discover how Elezorne can transform your business operations. Book a
            personalized demo with one of our experts.
          </p>
        </motion.div>
      </Section>

      {/* What to Expect */}
      <Section bgColor="white">
        <div className="mb-16">
          <Heading level="h2" centered>
            What to Expect
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {demoFeatures.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Demo Steps */}
      <Section bgColor="gray">
        <div className="mb-16">
          <Heading level="h2" centered>
            How It Works
          </Heading>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {demoSteps.map((step, index) => (
              <motion.div
                key={index}
                className="flex gap-6 items-start"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-600 text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Booking Form Section */}
      <Section bgColor="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Book Your Demo
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below and we'll confirm your demo appointment
              shortly.
            </p>
            <DemoBookingForm onSubmit={handleFormSubmit} />
          </motion.div>

          {/* Info Box */}
          <motion.div
            className="lg:sticky lg:top-32"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Demo Details
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    What We'll Cover
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Platform capabilities and features</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Solutions for your specific challenges</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Implementation approach and timeline</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Pricing and investment details</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Questions?
                  </h4>
                  <p className="text-gray-700 text-sm mb-4">
                    If you have any questions before booking, feel free to reach
                    out to us.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold text-gray-900">Email:</span>
                      <br />
                      <a
                        href="mailto:info@elezorne.com"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        info@elezorne.com
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-gray-900">Phone:</span>
                      <br />
                      <a
                        href="tel:+1234567890"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        +1 (234) 567-890
                      </a>
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <p className="text-green-800 text-sm font-semibold mb-2">
                    ✓ No Sales Pressure
                  </p>
                  <p className="text-green-700 text-sm">
                    We focus on understanding your needs and showing how we can
                    help. This is a consultative session.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section bgColor="gray">
        <div className="mb-16">
          <Heading level="h2" centered>
            Demo FAQs
          </Heading>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {[
            {
              q: "How long does the demo take?",
              a: "Our demos typically last 30-45 minutes, with additional time available for Q&A.",
            },
            {
              q: "Do I need to prepare anything?",
              a: "No special preparation needed. It helps if you can share details about your biggest operational challenges.",
            },
            {
              q: "Who should attend the demo?",
              a: "Key stakeholders like operations managers, business owners, or decision-makers benefit most from attending.",
            },
            {
              q: "What if I need to reschedule?",
              a: "No problem! You can reschedule anytime by contacting us or through your confirmation email.",
            },
          ].map((faq, index) => (
            <motion.details
              key={index}
              className="bg-white border border-gray-200 rounded-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <summary className="p-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-50">
                {faq.q}
              </summary>
              <div className="px-4 pb-4 text-gray-700 border-t border-gray-200">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </Section>
    </div>
  );
};
