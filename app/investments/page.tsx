import type { Metadata } from "next";
import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import { getService } from "@/lib/site";

export const metadata: Metadata = serviceMetadata("investments");

export default function Page() {
  return <ServicePage service={getService("investments")} />;
}
