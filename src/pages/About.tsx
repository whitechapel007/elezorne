import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, Target, Lightbulb } from "lucide-react";
import { Section, Heading } from "../components/Section";

export const About: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "We focus on delivering measurable improvements in efficiency and profitability",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We stay at the forefront of business process optimization practices",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "We work closely with clients as true partners in their success",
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
            About Elezorne
          </Heading>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Transforming organizations through intelligent business process
            optimization since [YEAR].
          </p>
        </motion.div>
      </Section>

      {/* Company Overview */}
      <Section bgColor="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                [Company Story and Background - To be provided by client]
              </p>
              <p>
                Today, we serve organizations across industries, helping them
                achieve operational excellence through proven methodologies and
                cutting-edge solutions.
              </p>
              <p>
                Our team combines deep industry expertise with a passion for
                driving real, sustainable change in how businesses operate.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 h-96 flex items-center justify-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <Users size={80} className="mx-auto text-blue-600 mb-4 opacity-50" />
              <p className="text-gray-600">Company Image/Logo Space</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section bgColor="gray">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div {...fadeInUp}>
            <div className="bg-white p-8 rounded-xl shadow-md h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To empower organizations to achieve unprecedented levels of
                operational efficiency, enabling them to compete effectively in
                their markets and deliver greater value to their stakeholders.
              </p>
            </div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-xl shadow-md h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To be the trusted partner of choice for organizations seeking to
                transform their business operations, known for delivering
                exceptional results and fostering lasting client partnerships.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Core Values */}
      <Section bgColor="white">
        <div className="mb-16">
          <Heading level="h2" centered>
            Our Core Values
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200"
              {...fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <value.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team Section */}
      <Section bgColor="blue">
        <div className="mb-16">
          <Heading level="h2" centered>
            Our Team
          </Heading>
          <p className="text-center text-gray-700 max-w-2xl mx-auto">
            Our team brings together decades of combined experience in business
            process optimization, technology implementation, and organizational
            change management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              {...fadeInUp}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-48 flex items-center justify-center">
                <Users size={64} className="text-blue-300" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  [Team Member Name]
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  [Position/Title]
                </p>
                <p className="text-gray-600 text-sm">
                  [Brief bio or expertise - To be provided by client]
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Call to Action */}
      <Section bgColor="white">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Ready to discover how Elezorne can transform your organization?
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
