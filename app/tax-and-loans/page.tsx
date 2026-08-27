import type { Metadata } from "next";
import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import { getService } from "@/lib/site";

export const metadata: Metadata = serviceMetadata("tax-and-loans");

export default function Page() {
  return <ServicePage service={getService("tax-and-loans")} />;
}
