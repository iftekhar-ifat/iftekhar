import React from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import RemoteMDX from "../shared/remote-mdx";
import TimelineMDXWrapper from "../shared/shared-component";

type ExperienceData = {
  id: number;
  role: string;
  company: string;
  companyUrl?: string;
  employmentType?: string;
  logo?: string;
  date: string;
  location: string;
  description: string;
};

const experienceData: ExperienceData[] = [
  {
    id: 1,
    role: "Research Intern, Computer Vision (MIRA Wing)",
    company: "Center for Computational & Data Sciences (CCDS)",
    companyUrl: "https://ccds.ai/people/iftekhar-ahmed",
    logo: "/assets/ccds-logo.png",
    date: "Nov. 2025 – Sep. 2026",
    location: "Remote",
    description: `- Built **[TFFM+](https://tffm-module.github.io/tffm-plus/)** as first author, a graph module that keeps segmented retinal arteries and veins connected, since measurements like vessel width and branching depend on unbroken vessels.
- Cut broken-vessel errors by **32%** (Betti-0, 36.76 to 24.94) on **five unseen datasets without retraining**.
- Benchmarked five segmentation models (U-Net, Attention U-Net, UNet++, SegNet, TransUNet) on panoramic dental X-rays with a shared preprocessing, augmentation and boundary-aware training pipeline, reaching **91.38% Dice**, published at [IEEE BECITHCON 2025](https://ieeexplore.ieee.org/document/11503995).`,
  },
  {
    id: 2,
    role: "AI Engineer & Researcher",
    company: "Intex Research Lab",
    companyUrl: "https://www.linkedin.com/company/intex-lab/",
    logo: "/assets/intex-logo.png",
    date: "May 2024 – Sep. 2026",
    location: "Sylhet, Bangladesh",
    description: `- Built PyTorch training and evaluation pipelines for medical image classification and segmentation, published in **[IEEE Access (Q1)](https://ieeexplore.ieee.org/document/10772229)** (skin cancer) and **[Scientific Reports (Q1)](https://www.nature.com/articles/s41598-026-57108-x)** (dental X-rays).
- Wrote the proposal that won funding from Saudi Arabia's **National Cybersecurity Authority (NCA)** for a privacy-preserving federated learning platform for healthcare, and led the project.
- Built full-stack web apps end to end, including [Expert Tourism](https://www.experttourism.pt/), working directly with the client.`,
  },
];

export default function ExperienceSection() {
  return (
    <div className="font-mono max-w-full">
      <div className="flex items-center mb-4">
        <div className="font-semibold">Experience:</div>
      </div>
      <div className="space-y-6">
        {experienceData.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="relative flex items-center justify-center shrink-0 self-start size-11 border rounded-md bg-white overflow-hidden">
              {item.logo ? (
                <Image
                  src={item.logo}
                  alt={item.company}
                  fill
                  className="object-contain p-1"
                />
              ) : (
                <Building2 className="h-7 w-7 text-neutral-500" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-col gap-x-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="text-primary">{item.role}</div>
                  <div className="text-sm text-muted-foreground">
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 dark:text-blue-400 underline underline-offset-4 decoration-blue-500/35 transition-colors duration-150 hover:text-cyan-500 dark:hover:text-cyan-500 hover:decoration-cyan-500/70 active:text-cyan-500 focus-visible:rounded focus-visible:outline focus-visible:outline-cyan-500 focus-visible:outline-offset-2"
                      >
                        {item.company}
                      </a>
                    ) : (
                      item.company
                    )}
                    {item.employmentType && (
                      <span> · {item.employmentType}</span>
                    )}
                  </div>
                </div>
                <div className="shrink-0 text-xs text-muted-foreground sm:text-right">
                  <div>{item.date}</div>
                  <div>{item.location}</div>
                </div>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                <TimelineMDXWrapper>
                  <RemoteMDX content={item.description} />
                </TimelineMDXWrapper>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
