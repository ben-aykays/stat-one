import { 
  Stethoscope, 
  Activity, 
  FlaskConical, 
  ClipboardCheck, 
  BriefcaseMedical, 
  Baby, 
  Bone, 
  HeartPulse, 
  Thermometer, 
  Syringe, 
  Eye, 
  Ear, 
  ShieldAlert, 
  Clock, 
  UserCheck,
  Zap
} from 'lucide-react';

export const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Illness Treatment",
    description: "Fast, expert care for fevers, coughs, and other everyday illnesses that don’t require the ER.",
    details: ["Influenza & Viral Infections", "Strep Throat & Tonsillitis", "Sinusitis & Respiratory Care"]
  },
  {
    icon: Bone,
    title: "Minor Injury & Orthopedics",
    description: "Expert orthopedic care for non-life-threatening injuries. We provide on-site digital imaging and stabilization for fractures, sprains, and strains, ensuring you get back to your active lifestyle without the hospital wait.",
    details: ["Sprains & Ligament Strains", "Non-Displaced Fractures", "Joint Pain & Inflammation", "Sports-Related Injuries", "Back & Neck Pain", "Splinting & Bracing"]
  },
  {
    icon: BriefcaseMedical,
    title: "Lacerations & Wound Care",
    description: "Precision wound management including multi-layer suturing, advanced cleaning, and infection prevention. Our providers are skilled in cosmetic-grade closures to minimize scarring and promote optimal healing.",
    details: ["Deep Cuts & Lacerations", "Stitches, Staples & Glue", "Wound Debridement", "Minor Burn Management", "Abscess & Cyst Care", "Tetanus Prophylaxis"]
  },
  {
    icon: FlaskConical,
    title: "On-Site Lab Testing",
    description: "State-of-the-art diagnostic laboratory capable of providing rapid results. Most tests are processed in-house during your visit, allowing for immediate treatment decisions and targeted therapy.",
    details: ["Rapid Flu, Strep & COVID", "Comprehensive Blood Panels", "Urinalysis & Cultures", "STD/STI Screenings", "Drug & Alcohol Testing", "Glucose Monitoring"]
  },
  {
    icon: ClipboardCheck,
    title: "Physical Exams",
    description: "Thorough medical evaluations for various requirements. We provide the necessary documentation and clinical assessment to ensure you are cleared for your next endeavor, whether it's sports, school, or work.",
    details: ["Sports & School Physicals", "DOT & CDL Examinations", "Pre-Employment Screening", "Camp & Travel Physicals", "Annual Wellness Checks", "Insurance Evaluations"]
  },
  {
    icon: Baby,
    title: "Pediatric Urgent Care",
    description: "Gentle, specialized care for infants, children, and adolescents. Our pediatric-friendly environment and compassionate staff ensure that your little ones feel safe and comfortable while receiving top-tier medical attention.",
    details: ["Childhood Fevers & Rashes", "Pediatric Asthma Care", "Croup & Respiratory Issues", "Ear & Eye Infections", "Minor Pediatric Injuries", "Wellness Consultations"]
  },
  {
    icon: Syringe,
    title: "Vaccinations & Immunizations",
    description: "Proactive health protection through a comprehensive range of vaccines. We maintain a full inventory of essential immunizations for travel, school, and seasonal protection for all age groups.",
    details: ["Annual Influenza Vaccines", "Tetanus & Pertussis (Tdap)", "Travel Immunizations", "Hepatitis A & B", "MMR & Varicella", "Pneumococcal Vaccines"]
  },
  {
    icon: Zap,
    title: "Allergy & Asthma Care",
    description: "Immediate intervention for acute respiratory and allergic episodes. We provide nebulizer treatments, epinephrine administration, and long-term management strategies for chronic sufferers.",
    details: ["Acute Allergic Reactions", "Asthma Flare-Ups", "Nebulizer Therapy", "Hives & Skin Allergies", "Insect Bite Reactions", "Seasonal Allergy Relief"]
  },
  {
    icon: Eye,
    title: "Eye & Ear Conditions",
    description: "Specialized diagnostics for sensory health. From removing foreign objects to treating painful infections, our team uses specialized equipment to protect your vision and hearing.",
    details: ["Conjunctivitis (Pink Eye)", "Otitis Media & Externa", "Foreign Body Removal", "Ear Wax Impaction", "Eye Abrasions & Styes", "Sudden Hearing Loss"]
  },
  {
    icon: ShieldAlert,
    title: "Skin Conditions",
    description: "Expert dermatological assessment for acute skin issues. We diagnose and treat a variety of rashes, infections, and inflammatory conditions to restore your skin's health and comfort.",
    details: ["Rashes, Eczema & Psoriasis", "Cellulitis & Skin Infections", "Poison Ivy & Oak", "Shingles (Herpes Zoster)", "Bacterial & Fungal Issues", "Bite & Sting Management"]
  },
  {
    icon: HeartPulse,
    title: "Occupational Medicine",
    description: "Comprehensive health services for the local workforce. We partner with employers to provide efficient injury management, regulatory compliance testing, and proactive wellness programs.",
    details: ["Workers' Compensation Care", "Post-Offer Physicals", "Random Drug Screening", "Breath Alcohol Testing", "Workplace Injury Triage", "OSHA Compliance Exams"]
  },
  {
    icon: Activity,
    title: "Digital X-Ray Services",
    description: "High-resolution digital imaging for rapid internal assessment. Our on-site radiology suite allows for immediate visualization of bones and soft tissues, interpreted by our clinical providers in real-time.",
    details: ["Chest & Lung Imaging", "Extremity & Joint X-Rays", "Abdominal Diagnostics", "Spinal Assessments", "Injury Verification", "Digital Image Sharing"]
  },
  {
    icon: Thermometer,
    title: "IV Hydration & Meds",
    description: "Direct intravenous therapy for rapid symptom relief. We provide fluid resuscitation and IV medications for patients suffering from dehydration, severe nausea, or acute pain.",
    details: ["Clinical Dehydration", "Nausea & Vomiting Relief", "Migraine Intervention", "IV Antibiotic Therapy", "Electrolyte Replacement", "Vitamin Infusions"]
  },
  {
    icon: Ear,
    title: "Audiology Screening",
    description: "Baseline hearing evaluations and ear health monitoring. We provide clinical screenings to detect hearing loss and offer guidance on protective measures and further specialist referrals.",
    details: ["Baseline Hearing Tests", "Tinnitus Assessments", "Ear Protection Fitting", "Aural Hygiene Care", "Hearing Health Consult", "Specialist Referrals"]
  },
  {
    icon: UserCheck,
    title: "Telemedicine Visits",
    description: "Secure, high-definition virtual consultations. Access our board-certified providers from the comfort of your home for follow-ups, prescription refills, and non-emergency medical advice.",
    details: ["Virtual Clinical Consults", "Prescription Management", "Follow-up Appointments", "Lab Result Reviews", "Medical Guidance", "Secure Video Platform"]
  }
];

export const FAQS = [
  {
    question: "What is the difference between Urgent Care and the ER?",
    answer: "Urgent care is for non-life-threatening conditions that still require immediate attention, such as minor fractures, infections, or high fevers. The ER is for life-threatening emergencies like chest pain, severe trauma, or difficulty breathing. Choosing urgent care for minor issues saves you time and significantly reduces your medical costs."
  },
  {
    question: "Do I need an appointment?",
    answer: "No, we are a walk-in clinic. However, you can use our 'Check-In Now' feature to reserve a spot and wait in the comfort of your home, which further minimizes your time in our waiting room."
  },
  {
    question: "What insurance do you accept?",
    answer: "We accept most major insurance plans, including Blue Cross Blue Shield, Aetna, UnitedHealthcare, Cigna, and Medicare. We also offer affordable self-pay rates for patients without insurance."
  },
  {
    question: "What should I bring to my visit?",
    answer: "Please bring a valid photo ID, your current insurance card, and a list of any medications you are currently taking. If the patient is a minor, they must be accompanied by a legal guardian."
  },
  {
    question: "How long is the typical wait time?",
    answer: "Our average wait time is less than 20 minutes. You can check our live wait time tracker on the homepage for real-time updates."
  }
];
