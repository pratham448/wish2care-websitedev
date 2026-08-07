import type { EntityDoctor } from "./types";

/** Source: Wish2Care Doctor Panel Master List (5 Aug 2026) */
export const hospitalDoctors: EntityDoctor[] = [
  {
    department: "Cardiology",
    name: "Dr. Rishi Bhargava",
    qualifications: "MBBS, MD (Med), DM (Cardiology)",
    role: "Consultant Cardiologist",
    experience: "18 Years",
  },
  {
    department: "Cardiology",
    name: "Dr. Rakesh Tirmale",
    qualifications: "MBBS, MD (Med), DM (Cardiology)",
    role: "Consultant Cardiologist",
    experience: "20 Years",
  },
  {
    department: "General & Laparoscopic Surgery",
    name: "Dr. Gaurav Sangam",
    qualifications: "M.S. (Ayu), General Surgery",
    role: "Consulting Proctologist & Anorectal Surgeon",
    experience: "17 Years",
  },
  {
    department: "General & Laparoscopic Surgery",
    name: "Dr. Vishal Yadav",
    qualifications: "MBBS, DNB (Gen. Surgeon)",
    role: "Laparoscopic & Bariatric Surgeon",
    experience: "15 Years",
  },
  {
    department: "General & Laparoscopic Surgery",
    name: "Dr. Siddhi Gharat",
    qualifications: "MBBS, DNB (Gen. Surgeon), FMAS",
    role: "Laparoscopic Surgeon & Endoscopist",
    experience: "13 Years",
  },
  {
    department: "Urology",
    name: "Dr. Prakash Sankapal",
    qualifications: "MBBS, MS (Surgery), MCh (Urology), DNB",
    role: "Consultant Urologist",
    experience: "16 Years",
  },
  {
    department: "Urology",
    name: "Dr. Ganesh Sonawane",
    qualifications: "MBBS, DNB Surgery, DrNB Urology",
    role: "Uro-Oncosurgeon, Andrologist & Kidney Transplant Surgeon",
    experience: "16 Years",
  },
  {
    department: "Neurosurgery",
    name: "Dr. Madhukar Nayak",
    qualifications: "MBBS, MS, DNB (Neurosurgery)",
    role: "Neurosurgeon, Neurointerventionist & Spine Surgeon",
    experience: "25 Years",
  },
  {
    department: "Neurosurgery",
    name: "Dr. Adam Kamruddin",
    qualifications: "MBBS, MS (Neurosurgery)",
    role: "Consultant Neurosurgeon",
    experience: "12 Years",
  },
  {
    department: "Nephrology",
    name: "Dr. Ashay Shingare",
    qualifications: "MBBS, MD (Gen. Medicine), DNB (Nephrology)",
    role: "Consultant Nephrologist",
    experience: "12 Years",
  },
  {
    department: "Nephrology",
    name: "Dr. Jyoti Bansode",
    qualifications: "MBBS, MD (Gen. Medicine), DM (Nephrology)",
    role: "Nephrologist & Kidney Specialist",
    experience: "10 Years",
  },
  {
    department: "Gastroenterology & Hepatology",
    name: "Dr. Shankar Bhanushali",
    qualifications: "MD Medicine, DM (Gastroenterology)",
    role: "Gastroenterologist & Hepatologist",
    experience: "12 Years",
  },
  {
    department: "Orthopaedics & Spine",
    name: "Dr. Sumeet Sonawane",
    qualifications: "MBBS, MS (Ortho), Fellowship in Spine Surgery",
    role: "Orthopaedic & Spine Surgeon",
    experience: "10 Years",
  },
  {
    department: "Orthopaedics & Spine",
    name: "Dr. Mayur M. Vadhel",
    qualifications: "MBBS, D'Ortho, DNB, MS (Ortho)",
    role: "Consultant Orthopaedic Surgeon",
    experience: "16 Years",
  },
  {
    department: "Gynaecology & Obstetrics",
    name: "Dr. Pranali Tarkar",
    qualifications: "MBBS, DNB, Gynaecology (DGO)",
    role: "Consultant Gynaecologist",
    experience: "9 Years",
  },
  {
    department: "Paediatrics",
    name: "Dr. Rupesh Shinde",
    qualifications: "MBBS, MD (Pediatric)",
    role: "Consultant Pediatrician",
    experience: "14 Years",
  },
  {
    department: "ENT & Head-Neck Oncosurgery",
    name: "Dr. Vitthal Kale",
    qualifications: "MBBS, MS (ENT), Fellow Head Neck Oncosurgery",
    role: "Consultant ENT Surgeon",
    experience: "17 Years",
  },
  {
    department: "Psychiatry",
    name: "Dr. Amit Sonawane",
    qualifications: "MBBS, MD (Psychiatry)",
    role: "Consultant Psychiatrist",
    experience: "11 Years",
  },
  {
    department: "Psychiatry",
    name: "Dr. Chetan Vishpute",
    qualifications: "MBBS, MD (Psychiatry)",
    role: "Consultant Psychiatrist",
    experience: "14 Years",
  },
  {
    department: "Neurology",
    name: "Dr. Rashik Kannan",
    qualifications: "MBBS, MD (Gen. Medicine), DNB (Neurology)",
    role: "Consultant Neurologist",
    experience: "11 Years",
  },
  {
    department: "General Medicine",
    name: "Dr. Shubham Pathak",
    qualifications: "MBBS",
    role: "General Physician",
    experience: "Not specified",
  },
  {
    department: "General Medicine",
    name: "Dr. Meenu Marshleen",
    qualifications: "MBBS, MD (General Medicine)",
    role: "General Physician",
    experience: "5 Years",
  },
  {
    department: "Physiotherapy & Rehabilitation",
    name: "Dr. Omprakash Mahajan",
    qualifications: "B.P.Th, MUHS (Nashik), COMT (Mumbai)",
    role: "Consultant Physiotherapist",
    experience: "10 Years",
  },
  {
    department: "Physiotherapy & Rehabilitation",
    name: "Dr. Sarita Kalburgi",
    qualifications: "B.P.Th, BPT",
    role: "Neuro Physiotherapist",
    experience: "15 Years",
  },
];

export function groupDoctorsByDepartment(doctors: EntityDoctor[]) {
  const map = new Map<string, EntityDoctor[]>();
  for (const doctor of doctors) {
    const list = map.get(doctor.department) ?? [];
    list.push(doctor);
    map.set(doctor.department, list);
  }
  return Array.from(map.entries()).map(([department, members]) => ({
    department,
    members,
  }));
}
