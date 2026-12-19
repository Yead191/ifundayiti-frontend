export type TApplicationStatus =
  | "submitted"
  | "underReview"
  | "approved"
  | "rejected"
  | "finalist"
  | "top3"
  | "winner"
  | "archived";

export interface ApplicationTrackData {
  _id: string;
  applicationPeriod: {
    title: string;
  };
  personal: {
    name: string;
    dob: string;
    nationality: string;
    location: string;
    image?: string;
  };
  contact: {
    email: string;
    phone: string;
  };
  identification: {
    nationalId: string;
    passport: string;
  };
  grant: {
    projectName: string;
    projectDescription: string;
    requestedAmount: number;
    fundUsage: string;
    expectedImpact: string;
  };
  background: {
    occupation: string;
    financialBackground: string;
  };
  documents: {
    type: string;
    url: string;
  }[];
  status: TApplicationStatus;
  rejectionReason?: string;
  successStory?: string;
  awardedAmount?: number;
  createdAt: string;
  updatedAt: string;
}

export const POSITIVE_STEPS = [
  { key: "submitted", label: "Submitted" },
  { key: "underReview", label: "Under Review" },
  { key: "approved", label: "Top 10" },
  { key: "finalist", label: "Top 5" },
  { key: "top3", label: "Top 3" },
  { key: "winner", label: "Winner" },
];
