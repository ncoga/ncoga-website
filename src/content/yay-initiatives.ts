import type { YayPillar } from "@/content/yay-pillars";

export type InitiativePreview = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type InitiativeDownload = {
  href: string;
  fileName: string;
  pillar: string;
  document: string;
  label: string;
  preview: InitiativePreview;
};

function pdf(fileName: string): Pick<InitiativeDownload, "href" | "fileName"> {
  return {
    href: `/pdfs/${encodeURIComponent(fileName)}`,
    fileName,
  };
}

function cover(
  src: string,
  alt: string,
): Pick<InitiativeDownload, "document" | "label" | "preview"> {
  return {
    document: "Initiatives through December 2027",
    label: "Download the guide",
    preview: { src, alt, width: 695, height: 900 },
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
        pillar: "Education",
        ...cover(
          "/images/initiatives/education.png",
          "Cover of the Education Pillar member initiative guide, 2026 through December 2027.",
        ),
      },
    ],
  },
  "networking-career-growth": {
    body: "Networking & Career Growth is preparing quarterly industry roundtables and a resume review window, so members can meet professionals and get feedback on their resumes. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(networkingGuide),
        pillar: "Networking & Career Growth",
        ...cover(
          "/images/initiatives/networking.png",
          "Cover of the Networking and Career Growth member initiative guide, 2026 through December 2027.",
        ),
      },
    ],
  },
  "community-health-philanthropy": {
    body: "This pillar is preparing work in community health, financial literacy, and outreach, including health screenings, workshops, donation drives, and volunteer opportunities. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(communityGuide),
        pillar: "Community Engagement, Health & Philanthropy",
        ...cover(
          "/images/initiatives/community.png",
          "Cover of the Community Engagement, Health and Philanthropy member initiative guide, 2026 through December 2027.",
        ),
      },
    ],
  },
  "internal-public-affairs": {
    body: "Internal Affairs is preparing Leader Chats and clearer ways for members to reach the people leading the organization. Public Affairs is preparing partnership pathways that connect outside opportunities with the right pillar. Both guides are ready to download.",
    downloads: [
      {
        ...pdf(internalGuide),
        pillar: "Internal Affairs",
        ...cover(
          "/images/initiatives/internal-affairs.png",
          "Cover of the Internal Affairs member initiative guide, 2026 through December 2027.",
        ),
      },
      {
        ...pdf(publicAffairsGuide),
        pillar: "Public Affairs",
        ...cover(
          "/images/initiatives/public-affairs.png",
          "Cover of the Public Affairs member initiative guide, 2026 through December 2027.",
        ),
      },
    ],
  },
  "public-communications": {
    body: "Public Communications is strengthening the website, social storytelling, and educational content, and developing Sudden Pop-Outs, gatherings that bring members together. The guide through December 2027 is ready to download.",
    downloads: [
      {
        ...pdf(communicationsGuide),
        pillar: "Public Communications",
        ...cover(
          "/images/initiatives/communications.png",
          "Cover of the Public Communications member initiative guide, 2026 through December 2027.",
        ),
      },
    ],
  },
};

export const allPillarInitiatives: InitiativeDownload = {
  ...pdf(allGuides),
  pillar: "All pillars",
  document: "Every pillar guide in one file",
  label: "Download the guide",
  preview: {
    src: "/images/initiatives/all-pillars.png",
    alt: "Cover of the NCOGA YAY 2026–2027 pillar initiatives guide.",
    width: 695,
    height: 900,
  },
};

export const allPillarInitiativesBody =
  "Each pillar has written down the initiatives it is preparing through December 2027. This file gathers those guides in one place.";

const meetingMinutesFile = "NCOGA YAY First General Meeting Minutes 2026.pdf";

export const firstGeneralMeetingMinutes: InitiativeDownload = {
  ...pdf(meetingMinutesFile),
  pillar: "Meeting minutes",
  document: "Saturday, November 7, 2026",
  label: "Download the minutes",
  preview: {
    src: "/images/initiatives/first-general-meeting-minutes.png",
    alt: "Cover of the NCOGA YAY first general membership meeting minutes, Saturday, November 7, 2026.",
    width: 695,
    height: 900,
  },
};

export const firstGeneralMeetingMinutesBody =
  "NCOGA YAY held its first general membership meeting on Saturday, November 7, 2026. These minutes are the public record of that gathering, for members who could not attend and for anyone who wants to look back at what was shared.";
