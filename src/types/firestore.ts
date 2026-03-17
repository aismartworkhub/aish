import { Timestamp } from "firebase/firestore";

/* ─── site_settings 컬렉션 ─── */

export interface HeroSlide {
  imageUrl: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
  displayOrder: number;
}

export interface HeroSettings {
  slides: HeroSlide[];
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface StatsItem {
  label: string;
  value: number;
  unit: string;
  icon: string;
  displayOrder: number;
}

export interface StatsDashboard {
  items: StatsItem[];
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface CtaConfig {
  buttonText: string;
  buttonUrl: string;
  isFloatingEnabled: boolean;
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface WorkathonBannerSettings {
  isActive: boolean;
  targetDate: Timestamp;
  title: string;
  description: string;
  linkUrl: string;
  bannerImageUrl: string;
  updatedAt: Timestamp;
  updatedBy: string;
}

/* ─── quick_banners 컬렉션 ─── */

export type QuickBannerPosition = "TOP" | "BOTTOM" | "MODAL";

export type QuickBannerStyle = "INFO" | "PROMOTION" | "WARNING" | "EVENT";

export interface QuickBanner {
  id?: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  ctaOpenNewTab: boolean;
  style: QuickBannerStyle;
  position: QuickBannerPosition;
  backgroundColor: string | null;
  textColor: string | null;
  targetPages: string[];
  isDismissible: boolean;
  isActive: boolean;
  startDate: Timestamp | null;
  endDate: Timestamp | null;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  updatedBy: string;
}

/* ─── programs 컬렉션 ─── */

export type ProgramCategory =
  | "REGULAR_FREE"
  | "REGULAR_PAID"
  | "ONLINE_PAID"
  | "OFFLINE_PAID"
  | "GOVERNMENT";

export type ProgramStatus = "PRO" | "FREE" | "SOON" | "GOV" | "CLOSED";

export interface CurriculumWeek {
  weekNumber: number;
  title: string;
  topics: string[];
}

export interface InstructorSummary {
  id: string;
  name: string;
  profileImageUrl: string;
  specialty: string;
}

export interface Program {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  thumbnailUrl: string;
  category: ProgramCategory;
  status: ProgramStatus;
  cohort: string;
  startDate: Timestamp;
  endDate: Timestamp;
  schedule: string;
  instructorIds: string[];
  instructorSummaries: InstructorSummary[];
  curriculum: CurriculumWeek[];
  isFeatured: boolean;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  updatedBy: string;
}

export type ExternalLinkType =
  | "NOTION"
  | "GOOGLE_SITES"
  | "GOOGLE_DRIVE"
  | "YOUTUBE"
  | "OTHER";

export interface ExternalLink {
  id?: string;
  title: string;
  url: string;
  linkType: ExternalLinkType;
  description: string;
  weekNumber: number | null;
  displayOrder: number;
  isPublic: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── instructors 컬렉션 ─── */

export interface SocialLinks {
  linkedin: string | null;
  youtube: string | null;
  instagram: string | null;
  github: string | null;
  personalSite: string | null;
}

export interface ProgramSummary {
  id: string;
  title: string;
  status: string;
  cohort: string;
}

export interface Instructor {
  id?: string;
  name: string;
  slug: string;
  profileImageUrl: string;
  title: string;
  organization: string;
  bio: string;
  specialties: string[];
  socialLinks: SocialLinks;
  programIds: string[];
  programSummaries: ProgramSummary[];
  isFeatured: boolean;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  updatedBy: string;
}

/* ─── posts 컬렉션 ─── */

export type BoardType = "NOTICE" | "RESOURCE" | "NEWS";

export interface DriveLink {
  title: string;
  url: string;
  fileType: string;
}

export interface Post {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  boardType: BoardType;
  category: string;
  tags: string[];
  attachmentMode: "UPLOAD" | "DRIVE_LINK";
  driveLinks: DriveLink[];
  isPinned: boolean;
  viewCount: number;
  authorName: string;
  authorUid: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Attachment {
  id?: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: Timestamp;
}

/* ─── videos 컬렉션 ─── */

export type VideoCategory = "LECTURE" | "WORKATHON" | "INTERVIEW" | "PROMO";

export interface Video {
  id?: string;
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnailUrl: string;
  category: VideoCategory;
  relatedProgramId: string | null;
  relatedInstructorId: string | null;
  duration: string;
  publishedAt: Timestamp;
  isFeatured: boolean;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  updatedBy: string;
}

/* ─── reviews 컬렉션 ─── */

export interface Review {
  id?: string;
  authorName: string;
  authorCohort: string;
  authorProfileUrl: string | null;
  content: string;
  rating: number;
  programId: string;
  programTitle: string;
  isApproved: boolean;
  isFeatured: boolean;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── workathons 컬렉션 ─── */

export type WorkathonStatus =
  | "UPCOMING"
  | "REGISTRATION_OPEN"
  | "REGISTRATION_CLOSED"
  | "ONGOING"
  | "COMPLETED";

export interface ScheduleItem {
  time: string;
  title: string;
  speaker: string | null;
}

export interface Workathon {
  id?: string;
  title: string;
  edition: number;
  slug: string;
  description: string;
  bannerImageUrl: string;
  eventDate: Timestamp;
  registrationStartDate: Timestamp;
  registrationEndDate: Timestamp;
  venue: string;
  address: string;
  mapEmbedUrl: string | null;
  schedule: ScheduleItem[];
  status: WorkathonStatus;
  maxParticipants: number;
  currentParticipantCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  updatedBy: string;
}

export type RegistrationStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "ATTENDED";

export interface WorkathonRegistration {
  id?: string;
  name: string;
  phone: string;
  email: string;
  organization: string;
  motivation: string;
  status: RegistrationStatus;
  registeredAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── faq 컬렉션 ─── */

export type FaqCategory =
  | "GENERAL"
  | "ENROLLMENT"
  | "WORKATHON"
  | "CERTIFICATE"
  | "TECHNICAL";

export interface Faq {
  id?: string;
  question: string;
  answer: string;
  category: FaqCategory;
  displayOrder: number;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── inquiries 컬렉션 ─── */

export type InquiryStatus = "NEW" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  content: string;
  category: "GENERAL" | "ENROLLMENT" | "PARTNERSHIP" | "OTHER";
  status: InquiryStatus;
  assignedTo: string | null;
  adminNote: string | null;
  repliedAt: Timestamp | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── gallery 컬렉션 ─── */

export interface GalleryAlbum {
  id?: string;
  title: string;
  description: string;
  coverImageUrl: string;
  eventDate: Timestamp;
  photoCount: number;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface GalleryPhoto {
  id?: string;
  imageUrl: string;
  thumbnailUrl: string;
  caption: string;
  displayOrder: number;
  uploadedAt: Timestamp;
}

/* ─── partners 컬렉션 ─── */

export type PartnerCategory = "GOVERNMENT" | "UNIVERSITY" | "CORPORATE" | "MEDIA";

export interface Partner {
  id?: string;
  name: string;
  logoUrl: string;
  websiteUrl: string | null;
  category: PartnerCategory;
  displayOrder: number;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── history 컬렉션 ─── */

export type HistoryCategory =
  | "FOUNDATION"
  | "EDUCATION"
  | "WORKATHON"
  | "PARTNERSHIP"
  | "AWARD";

export interface HistoryEntry {
  id?: string;
  year: number;
  month: number | null;
  title: string;
  description: string;
  category: HistoryCategory;
  displayOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/* ─── certificates 컬렉션 ─── */

export interface Certificate {
  id?: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  programId: string;
  programTitle: string;
  cohort: string;
  issueDate: Timestamp;
  certificateNumber: string;
  certificateFileUrl: string;
  status: "ISSUED" | "REVOKED";
  createdAt: Timestamp;
  updatedBy: string;
}

/* ─── admins 컬렉션 ─── */

export type AdminRole = "SUPER_ADMIN" | "ADMIN" | "EDITOR";

export interface Admin {
  email: string;
  displayName: string;
  profileImageUrl: string | null;
  role: AdminRole;
  permissions: string[];
  lastLoginAt: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
