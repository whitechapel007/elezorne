import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Section, Heading } from "../components/Section";

export const Projects: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const projects = [
    {
      id: "1",
      title: "[Project Name]",
      client: "[Client Name/Organization]",
      industry: "Manufacturing",
      challenge:
        "Client faced significant inefficiencies in their production planning and inventory management processes, leading to increased costs and delivery delays.",
      solution:
        "Implemented end-to-end process optimization covering production scheduling, inventory management, and supply chain coordination. Integrated with existing ERP system.",
      results: [
        "35% reduction in production cycle time",
        "$2.1M annual cost savings",
        "On-time delivery rate improved from 78% to 96%",
        "Inventory carrying costs reduced by 28%",
      ],
    },
    {
      id: "2",
      title: "[Project Name]",
      client: "[Client Name/Organization]",
      industry: "Financial Services",
      challenge:
        "Organization struggled with manual loan processing, resulting in slow turnaround times and inconsistent customer experiences.",
      solution:
        "Developed and implemented automated loan processing workflow with integrated compliance checks and digital documentation.",
      results: [
        "Loan processing time reduced from 15 days to 2 days",
        "Processing costs per loan decreased by 60%",
        "Customer satisfaction scores increased by 42%",
        "Compliance errors eliminated",
      ],
    },
    {
      id: "3",
      title: "[Project Name]",
      client: "[Client Name/Organization]",
      industry: "Healthcare",
      challenge:
        "Healthcare provider had fragmented processes across departments with poor data visibility and coordination.",
      solution:
        "Unified processes across clinical and administrative functions with integrated data systems and improved communication protocols.",
      results: [
        "Administrative tasks reduced by 40%",
        "Data accuracy improved by 95%",
        "Patient satisfaction increased by 28%",
        "Staff productivity improved by 32%",
      ],
    },
    {
      id: "4",
      title: "[Project Name]",
      client: "[Client Name/Organization]",
      industry: "Retail",
      challenge:
        "Multi-location retailer had inconsistent processes across stores, leading to operational inefficiencies and customer service gaps.",
      solution:
        "Standardized and automated point-of-sale, inventory, and customer service processes across all locations.",
      results: [
        "Sales per store increased by 18%",
        "Inventory shrinkage reduced by 22%",
        "Staff training time reduced by 50%",
        "Customer return rate decreased by 15%",
      ],
    },
  ];

  const industries = [
    "All",
    "Manufacturing",
    "Financial Services",
    "Healthcare",
    "Retail",
  ];

  const filteredProjects =
    selectedIndustry === "All" || selectedIndustry === null
      ? projects
      : projects.filter((p) => p.industry === selectedIndustry);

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
            Our Projects & Case Studies
          </Heading>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Proven results across industries. See how we've helped organizations
            achieve significant operational improvements.
          </p>
        </motion.div>
      </Section>

      {/* Filter Section */}
      <Section bgColor="white">
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
            Filter by Industry
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {industries.map((industry) => (
              <motion.button
                key={industry}
                onClick={() =>
                  setSelectedIndustry(
                    industry === "All" ? null : industry
                  )
                }
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                  (industry === "All" && selectedIndustry === null) ||
                  selectedIndustry === industry
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {industry}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-2">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mt-1">{project.client}</p>
                  </div>
                  <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium text-sm">
                    {project.industry}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Challenge
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Solution
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Results & Impact
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.results.map((result, rIndex) => (
                    <li
                      key={rIndex}
                      className="bg-green-50 border border-green-200 p-4 rounded-lg text-gray-800"
                    >
                      <p className="font-semibold text-green-700 text-sm">
                        {result}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No projects found for this industry.
            </p>
          </div>
        )}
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
              Ready to Achieve Similar Results?
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your organization reach new levels of
              operational efficiency.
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
