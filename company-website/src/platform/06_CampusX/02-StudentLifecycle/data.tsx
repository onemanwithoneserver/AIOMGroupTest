import type { CampusXIconKey } from "../shared";

export interface StudentLifecycleStage {
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: CampusXIconKey;
  accent: string;
  capabilities: string[];
}

export const studentLifecycleData = {
  eyebrow: "ONE PLATFORM · COMPLETE STUDENT LIFECYCLE",
  titleLead: "Every Stage of the",
  titleAccent: "Student Journey",
  stages: [
    {
      num: "01",
      title: "Admission & Enrolment Management",
      shortTitle: "Admissions",
      tagline: "Enquiry to Confirmed Seat",
      icon: "admission",
      accent: "#1D4ED8",
      capabilities: [
        "Student Enquiry and Lead Management",
        "Online Applications and Admissions",
        "Application Review and Document Verification",
        "Merit Lists and Seat Allocation",
        "Admission Quota and Reservation Management",
        "Student Registration and Enrolment",
      ],
    },
    {
      num: "02",
      title: "Student Information Management",
      shortTitle: "Student SIS",
      tagline: "Single Source of Truth",
      icon: "student",
      accent: "#0F766E",
      capabilities: [
        "Centralised Student Information System",
        "Personal and Family Information",
        "Academic History and Student Profiles",
        "Student Documents and Certificates",
        "Student Status and Lifecycle Tracking",
      ],
    },
    {
      num: "03",
      title: "Academic Management",
      shortTitle: "Academics",
      tagline: "Structured Delivery",
      icon: "academics",
      accent: "#0369A1",
      capabilities: [
        "Programme, Course and Department Management",
        "Curriculum and Syllabus Management",
        "Academic Calendar and Timetable",
        "Semester and Section Management",
        "Faculty and Subject Allocation",
        "Attendance Management",
      ],
    },
    {
      num: "04",
      title: "Learning & Assessment Management",
      shortTitle: "Assessment",
      tagline: "Exams, Grades & Transcripts",
      icon: "assessment",
      accent: "#C2410C",
      capabilities: [
        "Learning Journey Management",
        "Assignments and Internal Assessments",
        "Examination Scheduling",
        "Hall Tickets and Examination Management",
        "Results, Grades and Transcripts",
        "Academic Progress and Promotion",
      ],
    },
    {
      num: "05",
      title: "Placement & Career Management",
      shortTitle: "Placements",
      tagline: "Campus to Career",
      icon: "placement",
      accent: "#6D28D9",
      capabilities: [
        "Placement Registration",
        "Company and Recruiter Management",
        "Campus Recruitment Drives",
        "Internship Management",
        "Interview and Selection Tracking",
        "Career Progress Monitoring",
      ],
    },
    {
      num: "06",
      title: "Graduation & Alumni Management",
      shortTitle: "Alumni",
      tagline: "Lifelong Institutional Bond",
      icon: "alumni",
      accent: "#BE123C",
      capabilities: [
        "Graduation Eligibility and Clearance",
        "Degree and Certificate Management",
        "Convocation Management",
        "Alumni Registration",
        "Alumni Network and Engagement",
        "Graduate Tracking",
      ],
    },
  ] satisfies StudentLifecycleStage[],
};
