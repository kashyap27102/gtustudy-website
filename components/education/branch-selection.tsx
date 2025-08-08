"use client";

import { GTU_SYLLABUS_CONFIG } from "@/lib/gtu-syllabus-config";
import React from "react";
import { BranchCard } from "./branch-card";
import { usePathname, useRouter } from "next/navigation";

export function BranchSelection({
  sectionTitle = "Choose Your Engineering Branch",
  sectionSubtitle,
}: {
  sectionTitle?: string;
  sectionSubtitle?: string;
}) {
  // Use Next.js router for navigation
  const router = useRouter();
  const pathname = usePathname();

  const branches = Object.values(GTU_SYLLABUS_CONFIG);

  return (
    <section className="container mx-auto px-4 py-16">
      {(sectionTitle || sectionSubtitle) && (
        <div className="text-center mb-12">
          {sectionTitle && (
            <h2 className="text-3xl font-bold mb-4">{sectionTitle}</h2>
          )}
          {sectionSubtitle && (
            <p className="text-muted-foreground max-w-2xl mx-auto font-sans">
              {sectionSubtitle}
            </p>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {branches.map((branch) => (
          <BranchCard
            key={branch.id}
            branch={branch}
            onClick={() => router.push(`${pathname}/${branch.slug}`)}
          />
        ))}
      </div>
    </section>
  );
}
