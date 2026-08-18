export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  credentials: string;
  experience: string;
  fee: number;
  rating: number;
  availability: string;
  image: string;
};

export const departments = [
  { name: "Cardiology", slug: "cardiology", description: "Heart rhythm, hypertension, coronary and preventive cardiovascular care.", icon: "HeartPulse", accent: "from-rose-50 to-white", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85" },
  { name: "Oncology", slug: "oncology", description: "Multidisciplinary cancer evaluation, chemotherapy coordination and supportive care.", icon: "Ribbon", accent: "from-violet-50 to-white", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85" },
  { name: "Neurology", slug: "neurology", description: "Specialist assessment for stroke, headache, epilepsy and neurological disorders.", icon: "Brain", accent: "from-blue-50 to-white", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85" },
  { name: "Orthopedics", slug: "orthopedics", description: "Bone, joint, sports injury, spine and rehabilitation-focused treatment.", icon: "Bone", accent: "from-amber-50 to-white", image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85" },
  { name: "Pediatrics", slug: "pediatrics", description: "Child health, growth, vaccination guidance and acute pediatric care.", icon: "Baby", accent: "from-cyan-50 to-white", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85" },
  { name: "OB/GYN", slug: "ob-gyn", description: "Women’s health, antenatal care, gynecology and reproductive medicine.", icon: "Heart", accent: "from-pink-50 to-white", image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=85" },
  { name: "Emergency Medicine", slug: "emergency", description: "Rapid assessment and stabilization for urgent medical and surgical conditions.", icon: "Siren", accent: "from-red-50 to-white", image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=900&q=85" },
  { name: "Nephrology", slug: "nephrology", description: "Kidney disease, hypertension, dialysis coordination and renal follow-up.", icon: "Droplets", accent: "from-sky-50 to-white", image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=900&q=85" }
];

export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Arif Mahmud", specialty: "Cardiology & Internal Medicine", department: "Cardiology", credentials: "MBBS, FCPS (Medicine), MD (Cardiology)", experience: "14+ years", fee: 1500, rating: 4.9, availability: "Sat, Mon, Wed • 5:00–8:00 PM", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85" },
  { id: "d2", name: "Dr. Nusrat Jahan", specialty: "Obstetrics & Gynecology", department: "OB/GYN", credentials: "MBBS, FCPS (Obs & Gynae)", experience: "12+ years", fee: 1400, rating: 4.8, availability: "Sun, Tue, Thu • 4:00–7:00 PM", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85" },
  { id: "d3", name: "Dr. Tanvir Hasan", specialty: "Neurology", department: "Neurology", credentials: "MBBS, FCPS (Medicine), MD (Neurology)", experience: "11+ years", fee: 1600, rating: 4.9, availability: "Sat, Tue • 6:00–9:00 PM", image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=700&q=85" },
  { id: "d4", name: "Dr. Samia Rahman", specialty: "Pediatrics", department: "Pediatrics", credentials: "MBBS, FCPS (Pediatrics)", experience: "10+ years", fee: 1200, rating: 4.8, availability: "Sat–Thu • 3:00–6:00 PM", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85" },
  { id: "d5", name: "Dr. Reza Karim", specialty: "Orthopedic Surgery", department: "Orthopedics", credentials: "MBBS, MS (Orthopedics)", experience: "15+ years", fee: 1500, rating: 4.7, availability: "Sun, Mon, Wed • 6:00–9:00 PM", image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=700&q=85" },
  { id: "d6", name: "Dr. Farhan Ahmed", specialty: "Nephrology", department: "Nephrology", credentials: "MBBS, FCPS (Medicine), MD (Nephrology)", experience: "13+ years", fee: 1600, rating: 4.8, availability: "Sat, Mon, Thu • 4:30–7:30 PM", image: "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=700&q=85" }
];

export const services = [
  { title: "24/7 Emergency", text: "Immediate triage and stabilization for urgent medical and surgical conditions.", icon: "Siren", image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=900&q=85" },
  { title: "Diagnostic Imaging", text: "Modern imaging pathways for X-ray, ultrasound, CT and specialist investigations.", icon: "ScanLine", image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=85" },
  { title: "Laboratory Medicine", text: "Routine and specialist pathology services with structured reporting.", icon: "TestTube2", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85" },
  { title: "Health Checkups", text: "Preventive packages designed around age, risk profile and common health needs.", icon: "ClipboardHeart", image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=85" },
  { title: "Day Care Services", text: "Planned procedures and treatments with coordinated same-day discharge.", icon: "BedDouble", image: "https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?auto=format&fit=crop&w=900&q=85" },
  { title: "Pharmacy Support", text: "Prescription support and medication counselling through the hospital pharmacy.", icon: "Pill", image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=85" }
];

export const packages = [
  { name: "Essential Health Check", price: 3500, details: "CBC, fasting glucose, lipid profile, creatinine, urine R/E, ECG and physician review." },
  { name: "Executive Wellness", price: 6500, details: "Essential panel plus liver function, HbA1c, thyroid screening, chest X-ray and medical consultation." },
  { name: "Women’s Preventive Care", price: 5500, details: "CBC, glucose, thyroid screening, urine R/E, pelvic assessment and gynecology consultation." },
  { name: "Senior Health Review", price: 7000, details: "Cardiometabolic screening, kidney and liver profile, ECG, chest X-ray and physician assessment." }
];
