import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ContactFormData } from "../types";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  company: z.string().min(2, "Company name is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => void;
  className?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  className = "",
}) => {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onFormSubmit = async (data: ContactFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        console.log("Form data:", data);
      }
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onFormSubmit)}
      className={`space-y-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {submitted && (
        <motion.div
          className="bg-green-50 border border-green-300 text-green-800 px-4 py-4 rounded-lg flex items-start gap-3"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          <Check size={20} className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold">Message sent successfully!</p>
            <p className="text-sm text-green-700">We'll contact you shortly.</p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-primary-900 mb-2">
            First Name
          </label>
          <input
            {...register("firstName")}
            type="text"
            className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300"
            placeholder="John"
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary-900 mb-2">
            Last Name
          </label>
          <input
            {...register("lastName")}
            type="text"
            className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300"
            placeholder="Doe"
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-primary-900 mb-2">
            Email Address
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-primary-900 mb-2">
            Phone Number
          </label>
          <input
            {...register("phone")}
            type="tel"
            className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300"
            placeholder="+1 (555) 000-0000"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-primary-900 mb-2">
          Company Name
        </label>
        <input
          {...register("company")}
          type="text"
          className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300"
          placeholder="Acme Corporation"
        />
        {errors.company && (
          <p className="text-red-500 text-sm mt-2 font-medium">
            {errors.company.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-primary-900 mb-2">
          Message
        </label>
        <textarea
          {...register("message")}
          rows={5}
          className="w-full px-4 py-3 border border-primary-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-300 hover:border-primary-300 resize-none"
          placeholder="Tell us about your business challenges and how we can help..."
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-2 font-medium">
            {errors.message.message}
          </p>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-secondary-600 hover:bg-secondary-700 disabled:bg-primary-300 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-soft hover:shadow-medium active:scale-95"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </motion.button>
    </motion.form>
  );
};
