import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { ContactFormData } from "../types";
import { sendLeadToEmail } from "../utils/email";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  service: z.string(),
  company: z.string(),
  phone: z.string(),
  message: z.string(),
});

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => Promise<void> | void;
  className?: string;
}

const serviceOptions = [
  ["erp", "ERP implementation (Odoo or Sage)"],
  ["consulting", "Business consulting"],
  ["outsourcing", "Business process outsourcing (finance, HR or payroll)"],
  ["development", "Custom software or integration"],
  ["cloud", "Cloud hosting and infrastructure"],
  ["training", "ERP or system training"],
  ["support", "Ongoing system support"],
  ["supply", "General merchandise supply"],
  ["other", "Something else"],
];

export const ContactForm = ({ onSubmit, className = "" }: ContactFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [searchParams] = useSearchParams();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", service: searchParams.get("service") ?? "", company: "", phone: "", message: "" },
  });

  const submit = async (data: ContactFormData) => {
    setSubmitError("");
    try {
      if (onSubmit) {
        await onSubmit(data);
        setSubmitted(true);
        return;
      }

      const message = [
        "Hello Elezorne, I’d like to discuss a business requirement.",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company && `Organisation: ${data.company}`,
        data.phone && `Phone: ${data.phone}`,
        data.service && `Area of interest: ${serviceOptions.find(([value]) => value === data.service)?.[1] ?? data.service}`,
        data.message && `What I need help with: ${data.message}`,
      ].filter(Boolean).join("\n");
      sendLeadToEmail("Elezorne website enquiry", message);
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn’t prepare your enquiry. Please email ceo@elezornenig.com or call +234 812 297 8069.");
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className={`lead-form ${className}`}>
      {submitted && <div className="lead-success" role="status"><Check size={19}/><span>Your email app should open with the enquiry ready to send. Please review and send it there.</span></div>}
      <div className="lead-form-grid">
        <label className="lead-field"><span>Name <b>Required</b></span><input {...register("name")} autoComplete="name" placeholder="Your name" required aria-invalid={!!errors.name} />{errors.name && <small role="alert">{errors.name.message}</small>}</label>
        <label className="lead-field"><span>Work email <b>Required</b></span><input {...register("email")} type="email" autoComplete="email" placeholder="you@company.com" required aria-invalid={!!errors.email}/>{errors.email && <small role="alert">{errors.email.message}</small>}</label>
        <label className="lead-field"><span>What do you need help with?</span><select {...register("service")}><option value="">Select a service (optional)</option>{serviceOptions.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
        <label className="lead-field"><span>Organisation <em>Optional</em></span><input {...register("company")} autoComplete="organization" placeholder="Company or organisation"/></label>
        <label className="lead-field"><span>Phone <em>Optional</em></span><input {...register("phone")} type="tel" autoComplete="tel" placeholder="+234 800 000 0000"/></label>
      </div>
      <label className="lead-field"><span>Anything else we should know? <em>Optional</em></span><textarea {...register("message")} rows={4} placeholder="A short description of the goal, process or challenge is helpful."/></label>
      {submitError && <p className="lead-error" role="alert">{submitError}</p>}
      <button type="submit" className="lead-submit" disabled={isSubmitting}>{isSubmitting ? "Preparing enquiry…" : <>Continue by email <ArrowUpRight size={16}/></>}</button>
      <p className="lead-privacy">Your email app opens with your enquiry for you to review and send. If it does not open, email <a href="mailto:ceo@elezornenig.com">ceo@elezornenig.com</a>.</p>
    </form>
  );
};
