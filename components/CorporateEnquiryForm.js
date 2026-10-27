"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

import { submitCorporateEnquiry } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Pure-white field background for this form only — overrides the shadcn `bg-card`
// (Ivory/tan) token so inputs stand out against the Ivory page. Border + text
// styling stay as the shadcn primitives set them.
const FIELD_BG = "bg-white";

const TEAM_SIZES = ["1-20", "21-50", "51-100", "100+"];
const INTERESTS = [
  "Team Wellness Programmes",
  "Personalised Leadership Wellness",
  "Sahitam Retreat",
  "Not sure yet",
];

// Only Contact Person Name and Phone Number are mandatory. Every other field is
// optional — left blank, the form still submits. Email is still format-checked
// when something is entered (empty string is allowed through).
const schema = z.object({
  companyName: z.string().trim().optional(),
  contactName: z.string().trim().min(1, "Contact name is required"),
  designation: z.string().trim().optional(),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .regex(/^[0-9+()\-\s]+$/, "Enter a valid phone number"),
  teamSize: z.enum(TEAM_SIZES).optional(),
  interest: z.enum(INTERESTS).optional(),
  message: z.string().trim().optional(),
});

/**
 * Corporate Wellness enquiry form — shadcn/ui primitives (Input, Select,
 * Textarea, Button, Form) themed to the Heritage Warm palette, wired to
 * submitCorporateEnquiry -> `corporateEnquiries` Firestore collection +
 * Resend "corporate" notification.
 */
export default function CorporateEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: "",
      contactName: "",
      designation: "",
      email: "",
      phone: "",
      teamSize: undefined,
      interest: undefined,
      message: "",
    },
  });

  const onSubmit = async (values) => {
    setSubmitError(null);
    const res = await submitCorporateEnquiry(values);
    if (res.success) {
      setSubmitted(true);
      form.reset();
      toast.success("Thank you! We'll get back to you soon.");
    } else {
      setSubmitError(
        res.error || "Could not send your enquiry. Please try again."
      );
    }
  };

  return (
    <section id="enquire" className="w-full bg-bone scroll-mt-24">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
        <div className="max-w-[760px] mx-auto flex flex-col gap-4 md:gap-[18px]">
          <span className="font-eyebrow text-wood tracking-tracked">
            Let&apos;s Talk
          </span>
          <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
            LET&apos;S BUILD A HEALTHIER ORGANISATION.
          </h2>
          <p className="font-body text-taupe">
            Tell us about your organisation, your people and what you&apos;d like
            to address. We&apos;ll work with you to design a programme around your
            objectives.
          </p>

          <div className="mt-4 bg-beige border border-wood/15 rounded-brand p-6 sm:p-8 shadow-card">
            {submitted ? (
              <div
                className="p-6 rounded-brand bg-bone border border-olive/30 text-center space-y-2"
                role="alert"
              >
                <div className="w-10 h-10 rounded-full bg-olive text-bone flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-display-h3 text-deep-brown text-lg">
                  Enquiry sent
                </h3>
                <p className="font-body text-taupe text-sm">
                  Thank you — our corporate wellness team will be in touch shortly.
                </p>
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-deep-brown">
                          Company / Organisation Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. Meridian Technologies"
                            className={FIELD_BG}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Contact Person Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Ananya Rao"
                              className={FIELD_BG}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="designation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Designation / Role
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. HR Manager"
                              className={FIELD_BG}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Company Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@company.com"
                              className={FIELD_BG}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Phone Number
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+91 98765 43210"
                              className={FIELD_BG}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="teamSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Approximate Team Size
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className={FIELD_BG}>
                                <SelectValue placeholder="Select team size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {TEAM_SIZES.map((size) => (
                                <SelectItem key={size} value={size}>
                                  {size}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="interest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-sans text-deep-brown">
                            Interested In
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className={FIELD_BG}>
                                <SelectValue placeholder="Select an option" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {INTERESTS.map((item) => (
                                <SelectItem key={item} value={item}>
                                  {item}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-deep-brown">
                          Message
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            rows={4}
                            placeholder="Anything specific you'd like the programme to address?"
                            className={`resize-y ${FIELD_BG}`}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>Optional.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {submitError && (
                    <p
                      className="text-destructive text-sm font-sans"
                      role="alert"
                    >
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full h-12 btn-manrope uppercase tracking-button disabled:opacity-60"
                  >
                    {form.formState.isSubmitting ? "Sending…" : "Send Enquiry"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
