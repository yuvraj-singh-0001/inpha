"use client";

import { useSearchParams } from "next/navigation";
import EnquiryForm from "../components/EnquiryForm";

export default function ContactFormClient() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || undefined;
  const audienceParam = searchParams.get("audience") || undefined;

  return (
    <EnquiryForm
      defaultService={serviceParam}
      defaultAudience={audienceParam}
      submitLabel="Send Enquiry & Request Callback"
      redirectOnSuccess={true}
    />
  );
}
