import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Section, Heading } from "../components/Section";

export const Services: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const services = [
    {
      title: "Process Optimization",
      challenge:
        "Many organizations struggle with inefficient workflows, redundant processes, and unclear procedures that waste time and resources.",
      solution:
        "We analyze your current processes end-to-end, identify bottlenecks, and design optimized workflows tailored to your business needs.",
      benefits: [
        "Reduced operational costs",
        "Faster cycle times",
        "Improved consistency and quality",
        "Better resource utilization",
      ],
    },
    {
      title: "Workflow Automation",
      challenge:
        "Manual, repetitive tasks consume valuable employee time and are prone to errors, diverting focus from strategic initiatives.",
      solution:
        "We implement intelligent automation solutions that streamline workflows, reduce manual effort, and minimize human error.",
      benefits: [
        "Significant time savings",
        "Reduced errors and rework",
        "Increased team productivity",
        "24/7 operational capability",
      ],
    },
    {
      title: "Strategic Consulting",
      challenge:
        "Organizations often lack clarity on how to systematically improve operations or navigate complex organizational changes.",
      solution:
        "Our consultants provide strategic guidance, change management expertise, and implementation support to ensure successful transformation.",
      benefits: [
        "Clear transformation roadmap",
        "Organizational alignment",
        "Reduced change resistance",
        "Sustainable improvements",
      ],
    },
    {
      title: "Technology Implementation",
      challenge:
        "Selecting and implementing the right technology platform is complex and requires deep domain expertise.",
      solution:
        "We help select, configure, and implement business management systems that fit your specific operational needs.",
      benefits: [
        "Better system fit",
        "Faster implementation",
        "Higher user adoption",
        "Maximized ROI",
      ],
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
            Our Services
          </Heading>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Comprehensive business process optimization solutions designed to
            drive measurable results for your organization.
          </p>
        </motion.div>
      </Section>

      {/* Services Grid */}
      <Section bgColor="white">
        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-start ${
                index % 2 === 1 ? "md:grid-flow-col-dense" : ""
              }`}
              {...fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Content */}
              <div
                className={index % 2 === 1 ? "md:col-start-2" : ""}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {service.title}
                </h2>

                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    The Challenge
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {service.challenge}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Our Solution
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {service.solution}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Business Benefits
                  </h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, bIndex) => (
                      <li
                        key={bIndex}
                        className="flex items-start gap-3 text-gray-700"
                      >
                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visual */}
              <motion.div
                className={`bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 h-96 flex items-center justify-center ${
                  index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-blue-600" />
                  </div>
                  <p className="text-gray-600 font-semibold">
                    {service.title}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Implementation Approach */}
      <Section bgColor="gray">
        <div className="mb-16">
          <Heading level="h2" centered>
            Our Implementation Approach
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {[
            { step: "1", title: "Assessment", desc: "Analyze current state" },
            {
              step: "2",
              title: "Planning",
              desc: "Design solutions",
            },
            {
              step: "3",
              title: "Implementation",
              desc: "Execute changes",
            },
            {
              step: "4",
              title: "Optimization",
              desc: "Fine-tune processes",
            },
            { step: "5", title: "Support", desc: "Ongoing excellence" },
          ].map((phase, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center"
              {...fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                {phase.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {phase.title}
              </h3>
              <p className="text-sm text-gray-600">{phase.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section bgColor="blue">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Optimize Your Processes?
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can transform your business
              operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
              >
                Book a Demo <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </Section>
    </div>
  );
};
