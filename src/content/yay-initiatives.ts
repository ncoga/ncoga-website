import type { YayPillar } from "@/content/yay-pillars";

export type InitiativeDownload = {
  href: string;
  fileName: string;
  label: string;
};

function pdf(fileName: string): Pick<InitiativeDownload, "href" | "fileName"> {
  return {
    href: `/pdfs/${encodeURIComponent(fileName)}`,
    fileName,
  };
}

const educationGuide =
  "NCOGA YAY Education Pillar 2026 December 2027 Initiatives.pdf";
const networkingGuide =
  "NCOGA YAY Networking Career Growth Pillar 2026 December 2027 Initiatives.pdf";
const communityGuide =
  "NCOGA YAY Community Engagement Health Philanthropy Pillar 2026 December 2027 Initiatives.pdf";
const communicationsGuide =
  "NCOGA YAY Public Communications 2027 Initiatives.pdf";
const internalGuide =
  "NCOGA YAY Internal Affairs Pillar 2026 December 2027 Initiatives.pdf";
const publicAffairsGuide =
  "NCOGA YAY Public Affairs Updated Leadership Refresh.pdf";
const allGuides = "NCOGA YAY 2026 - Dec 2027ALLPillarInitiatives.pdf";

export const pillarInitiatives: Record<
  YayPillar["slug"],
  { body: string; downloads: readonly InitiativeDownload[] }
> = {
  education: {
    body: "Education is developing the NCOGA YAY Scholarship Compass, a website resource meant to help Ghanaian diaspora youth explore U.S. opportunities from bachelor’s study through doctoral work. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(educationGuide),
        label: "Download the 2027 initiatives (PDF)",
      },
    ],
  },
  "networking-career-growth": {
    body: "Networking & Career Growth is preparing quarterly industry roundtables and a resume review window, so members can meet professionals and get feedback on their resumes. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(networkingGuide),
        label: "Download the 2027 initiatives (PDF)",
      },
    ],
  },
  "community-health-philanthropy": {
    body: "This pillar is preparing work in community health, financial literacy, and outreach, including health screenings, workshops, donation drives, and volunteer opportunities. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(communityGuide),
        label: "Download the 2027 initiatives (PDF)",
      },
    ],
  },
  "internal-public-affairs": {
    body: "Internal Affairs is preparing Leader Chats and clearer ways for members to reach the people leading the organization. Public Affairs is preparing partnership pathways that connect outside opportunities with the right pillar. Both guides are ready to download.",
    downloads: [
      {
        ...pdf(internalGuide),
        label: "Download Internal Affairs initiatives (PDF)",
      },
      {
        ...pdf(publicAffairsGuide),
        label: "Download Public Affairs initiatives (PDF)",
      },
    ],
  },
  "public-communications": {
    body: "Public Communications is strengthening the website, social storytelling, and educational content, and developing Sudden Pop-Outs, gatherings that bring members together. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(communicationsGuide),
        label: "Download the 2027 initiatives (PDF)",
      },
    ],
  },
};

export const allPillarInitiatives: InitiativeDownload = {
  ...pdf(allGuides),
  label: "Download all pillar initiatives (PDF)",
};

export const allPillarInitiativesBody =
  "Each pillar has written down the initiatives it is preparing through December 2027. This file gathers those guides in one place.";
