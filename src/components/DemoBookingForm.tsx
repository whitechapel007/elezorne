import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Check } from "lucide-react";
import { DemoBookingData } from "../types";
import { sendLeadToEmail } from "../utils/email";

const demoSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  company: z.string(),
  phone: z.string(),
  industry: z.string(),
  service: z.string(),
  message: z.string(),
});

interface DemoFormProps {
  onSubmit?: (data: DemoBookingData) => Promise<void> | void;
  className?: string;
}

const industries = ["Manufacturing", "Distribution and wholesale", "Retail and trading", "Construction and real estate", "Oil and gas", "Healthcare and hospitality", "Professional services", "Public sector", "Other"];
const services = [
  ["erp", "ERP implementation (Odoo or Sage)"],
  ["consulting", "Business consulting"],
  ["outsourcing", "Business process outsourcing"],
  ["development", "Custom software or integration"],
  ["cloud", "Cloud hosting and infrastructure"],
  ["training", "ERP or system training"],
  ["supply", "General merchandise supply"],
  ["other", "Not sure yet"],
];

export const DemoBookingForm = ({ onSubmit, className = "" }: DemoFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DemoBookingData>({
    resolver: zodResolver(demoSchema),
    defaultValues: { name: "", email: "", company: "", phone: "", industry: "", service: "", message: "" },
  });

  const submit = async (data: DemoBookingData) => {
    setSubmitError("");
    try {
      if (onSubmit) {
        await onSubmit(data);
        setSubmitted(true);
        return;
      }

      const message = [
        "Hello Elezorne, I’d like to request a discovery conversation.",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company && `Organisation: ${data.company}`,
        data.phone && `Phone: ${data.phone}`,
        data.industry && `Industry: ${data.industry}`,
        data.service && `Area of interest: ${services.find(([value]) => value === data.service)?.[1] ?? data.service}`,
        data.message && `Context: ${data.message}`,
      ].filter(Boolean).join("\n");
      sendLeadToEmail("Elezorne discovery conversation request", message);
      setSubmitted(true);
    } catch {
      setSubmitError("We couldn’t prepare your request. Please email ceo@elezornenig.com or call +234 812 297 8069.");
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className={`lead-form ${className}`}>
      {submitted && <div className="lead-success" role="status"><Check size={19}/><span>Your email app should open with the request ready to send. Elezorne will follow up to agree a time once it arrives.</span></div>}
      <div className="lead-form-grid">
        <label className="lead-field"><span>Name <b>Required</b></span><input {...register("name")} autoComplete="name" placeholder="Your name" required aria-invalid={!!errors.name}/>{errors.name && <small role="alert">{errors.name.message}</small>}</label>
        <label className="lead-field"><span>Work email <b>Required</b></span><input {...register("email")} type="email" autoComplete="email" placeholder="you@company.com" required aria-invalid={!!errors.email}/>{errors.email && <small role="alert">{errors.email.message}</small>}</label>
        <label className="lead-field"><span>Organisation <em>Optional</em></span><input {...register("company")} autoComplete="organization" placeholder="Company or organisation"/></label>
        <label className="lead-field"><span>Phone <em>Optional</em></span><input {...register("phone")} type="tel" autoComplete="tel" placeholder="+234 800 000 0000"/></label>
        <label className="lead-field"><span>Industry <em>Optional</em></span><select {...register("industry")}><option value="">Select your industry</option>{industries.map((industry)=><option key={industry} value={industry}>{industry}</option>)}</select></label>
        <label className="lead-field"><span>What would you like to discuss? <em>Optional</em></span><select {...register("service")}><option value="">Select a service</option>{services.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
      </div>
      <label className="lead-field"><span>Brief context <em>Optional</em></span><textarea {...register("message")} rows={4} placeholder="What are you trying to improve or put in place?"/></label>
      {submitError && <p className="lead-error" role="alert">{submitError}</p>}
      <button type="submit" className="lead-submit" disabled={isSubmitting}>{isSubmitting ? "Preparing request…" : <>Request a discovery call <ArrowUpRight size={16}/></>}</button>
      <p className="lead-privacy">This is a request, not a confirmed appointment. Your email app opens with the details for you to review and send. Elezorne will follow up to agree a time.</p>
    </form>
  );
};
