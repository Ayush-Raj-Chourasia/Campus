// Valid Odisha College Email Domains
// This file contains all verified college and university email domains in Odisha

export const ODISHA_COLLEGE_DOMAINS = [
  // IITs in Odisha
  "@iitbbs.ac.in", // IIT Bhubaneswar
  
  // NITs in Odisha
  "@nitrkl.ac.in", // NIT Rourkela
  
  // IIIT in Odisha
  "@iiit-bh.ac.in", // IIIT Bhubaneswar
  
  // Central Universities
  "@cub.ac.in", // Central University of Odisha
  
  // State Universities
  "@bamu.edu.in", // Berhampur University (Khallikote University)
  "@fmuniversity.nic.in", // Fakir Mohan University
  "@nau.nic.in", // North Orissa University
  "@soauniversity.ac.in", // SOA University
  "@silicon.ac.in", // Silicon University
  "@cutm.ac.in", // Centurion University
  "@kiit.ac.in", // KIIT University
  "@xim.edu.in", // Xavier University
  "@nist.edu", // NIST (National Institute of Science and Technology)
  "@bput.ac.in", // Biju Patnaik University of Technology
  "@sambalpur.ac.in", // Sambalpur University
  "@utkal.ac.in", // Utkal University
  "@ouat.ac.in", // Orissa University of Agriculture and Technology
  
  // Government Engineering Colleges
  "@cet.edu.in", // College of Engineering and Technology, Bhubaneswar
  "@vssut.ac.in", // VSSUT Burla
  "@giet.edu", // Gandhi Institute of Engineering and Technology
  "@gita.edu.in", // Gandhi Institute of Technological Advancement
  "@igit.ac.in", // Indira Gandhi Institute of Technology
  "@iimt-bh.edu.in", // IIMT Bhubaneswar
  "@iter.ac.in", // Institute of Technical Education and Research
  "@ksbt.edu.in", // Kalinga School of Business and Technology
  "@moderneducation.edu.in", // Modern Engineering and Management Studies
  "@outr.ac.in", // Odisha University of Technology and Research
  "@pmec.ac.in", // Parala Maharaja Engineering College
  "@pace.edu.in", // PACE Engineering College
  "@saintgits.org", // Sainath College of Engineering
  "@trident.ac.in", // Trident Academy of Technology
  
  // Medical Colleges
  "@aiimsbhubaneswar.edu.in", // AIIMS Bhubaneswar
  "@scbmch.ac.in", // SCB Medical College
  "@mkcg.ac.in", // MKCG Medical College
  "@vimsar.ac.in", // VIMSAR
  
  // Management Institutes
  "@ximb.ac.in", // Xavier Institute of Management
  "@ksom.ac.in", // KIIT School of Management
  "@kiimt.ac.in", // KIIT Institute of Management
  
  // Law Colleges
  "@nluo.ac.in", // National Law University Odisha
  
  // Polytechnics
  "@bpodisha.gov.in", // Government Polytechnics
  
  // Generic .edu.in domains (for smaller colleges)
  ".edu.in", // Catch-all for educational institutions
  ".ac.in", // Catch-all for academic institutions
];

// Major institutes that might use custom domains
export const MAJOR_INSTITUTES = [
  "KIIT University",
  "SOA University", 
  "NIT Rourkela",
  "IIT Bhubaneswar",
  "IIIT Bhubaneswar",
  "Xavier University",
  "Silicon University",
  "Centurion University",
  "AIIMS Bhubaneswar"
];

// Validation function
export const isValidOdishaCollegeEmail = (email: string): boolean => {
  const lowercaseEmail = email.toLowerCase();
  
  // Check against all Odisha college domains
  return ODISHA_COLLEGE_DOMAINS.some(domain => lowercaseEmail.includes(domain.toLowerCase()));
};

// Get college name from email domain
export const getCollegeNameFromEmail = (email: string): string => {
  const domain = email.split('@')[1]?.toLowerCase();
  
  const collegeMap: Record<string, string> = {
    "iitbbs.ac.in": "IIT Bhubaneswar",
    "nitrkl.ac.in": "NIT Rourkela",
    "iiit-bh.ac.in": "IIIT Bhubaneswar",
    "kiit.ac.in": "KIIT University",
    "soauniversity.ac.in": "SOA University",
    "silicon.ac.in": "Silicon University",
    "cutm.ac.in": "Centurion University",
    "xim.edu.in": "Xavier University",
    "nist.edu": "NIST Bhubaneswar",
    "bput.ac.in": "BPUT",
    "utkal.ac.in": "Utkal University",
    "cet.edu.in": "CET Bhubaneswar",
    "vssut.ac.in": "VSSUT Burla",
    "iter.ac.in": "ITER (SOA University)",
    "aiimsbhubaneswar.edu.in": "AIIMS Bhubaneswar",
    "scbmch.ac.in": "SCB Medical College",
    "nluo.ac.in": "National Law University Odisha"
  };
  
  return collegeMap[domain] || "Odisha College/University";
};
