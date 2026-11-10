import { ExpandableWrapper } from "@/components/shared/expandable-wrapper";
import RemoteMDX from "@/components/shared/remote-mdx";
import TimelineMDXWrapper from "@/components/shared/shared-component";
import {
  Status,
  StatusIndicator,
  StatusLabel,
  StatusProps,
} from "@/components/ui/status";
import {
  Timeline,
  TimelineDate,
  TimelineDescription,
  TimelineHeader,
  TimelineItem,
  TimelineTitle,
} from "@/components/ui/timeline";
import { cn } from "@/lib/utils";
import React from "react";

type SubmittedWork = {
  id: number;
  date?: string;
  status?: StatusProps["status"];
  statusTitle?: string;
  title: string;
  description: string;
};

const submittedWorkData: SubmittedWork[] = [
  {
    id: 1,
    status: "hold",
    statusTitle: "Submitted",
    date: "Oct 10, 2026",
    title:
      "DAMP: Distribution-Aware Meta-Adaptive Prototype Calibration for Few-Shot Skin Lesion Classification",
    description: `Submitted our work **DAMP: Distribution-Aware Meta-Adaptive Prototype Calibration for Few-Shot Skin Lesion Classification** to _IEEE Transactions on Medical Imaging_`,
  },
];

export default function RecentWorks() {
  return (
    <ExpandableWrapper maxHeight={400}>
      <Timeline className="ml-4">
        {submittedWorkData.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineHeader>
              <div>
                <div
                  className={cn("flex items-center", item.status && "gap-2")}
                >
                  <TimelineDate>{item.date}</TimelineDate>
                  {item.status && (
                    <Status status={item.status}>
                      <StatusIndicator />
                      <StatusLabel text={item.statusTitle} />
                    </Status>
                  )}
                </div>

                <TimelineTitle>{item.title}</TimelineTitle>
              </div>
            </TimelineHeader>
            {item.description && (
              <TimelineDescription>
                <TimelineMDXWrapper>
                  <RemoteMDX content={item.description} />
                </TimelineMDXWrapper>
              </TimelineDescription>
            )}
          </TimelineItem>
        ))}
      </Timeline>
    </ExpandableWrapper>
  );
}
