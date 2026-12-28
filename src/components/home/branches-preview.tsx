import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BranchCard } from "@/components/branches/branch-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Branch } from "@/features/branches/branch.types";

export function BranchesPreview({ branches }: { branches: Branch[] }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Find us in Nepal"
          title={
            <>
              Three branches.
              <br />
              <span className="italic text-moss">One standard of care.</span>
            </>
          }
          description="From the Terai to the Kathmandu Valley, step into a calm space where a pharmacist has time for your questions."
          action={
            <Link href="/branches" className="btn btn-outline">
              All branch details
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch, index) => (
            <Reveal key={branch.id} delay={index * 90} className="h-full">
              <BranchCard branch={branch} featured={branch.isFlagship} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
