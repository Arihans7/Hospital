/* Demo data for Nilaya Hospitals. All names, numbers and people are fictional. */
const IMG = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

const HOSPITAL = {
  name: "Nilaya Hospitals",
  city: "Pune",
  address: "14 Riverside Road, Baner, Pune 411045",
  emergency: "1800 266 0101",
  emergencyTel: "18002660101",
  desk: "+91 20 6710 4400",
  deskTel: "+912067104400",
  email: "care@nilaya.example",
};

const DEPARTMENTS = [
  {
    slug: "cardiology",
    name: "Heart & Vascular",
    short: "Cardiology, cardiac surgery and vascular care",
    img: IMG("1530026405186-ed1f139313f8"),
    blurb:
      "A 24-hour cath lab, a dedicated cardiac ICU and surgeons who have performed over 6,000 bypass and valve procedures. Chest-pain patients are seen by a cardiologist within 10 minutes of arrival.",
    treats: ["Angioplasty and stenting", "Bypass and valve surgery", "Heart failure clinic", "Pacemakers and ICDs", "Preventive cardiology"],
  },
  {
    slug: "neuro",
    name: "Brain & Spine",
    short: "Neurology, neurosurgery and stroke care",
    img: IMG("1559757148-5c350d0d3c56"),
    blurb:
      "Pune's first certified stroke unit, with a door-to-needle target of 30 minutes. Neurosurgeons, neurologists and rehab therapists plan every case together.",
    treats: ["Stroke thrombolysis", "Epilepsy monitoring", "Spine surgery", "Brain tumour surgery", "Movement disorders"],
  },
  {
    slug: "ortho",
    name: "Bone & Joint",
    short: "Orthopaedics, joint replacement and sports injury",
    img: IMG("1579684385127-1ef15d508118"),
    blurb:
      "Robot-assisted knee and hip replacements, with most patients walking the same day. A sports injury clinic runs every Saturday for athletes and weekend runners.",
    treats: ["Robotic knee replacement", "Hip replacement", "Arthroscopy", "Fracture and trauma care", "Sports medicine"],
  },
  {
    slug: "oncology",
    name: "Cancer Care",
    short: "Medical, surgical and radiation oncology",
    img: IMG("1599045118108-bf9954418b76"),
    blurb:
      "Every new diagnosis is reviewed by a tumour board of oncologists, surgeons, radiologists and pathologists before treatment begins. Chemotherapy runs in a quiet daycare wing with its own pharmacy.",
    treats: ["Tumour board review", "Chemotherapy daycare", "Radiation therapy", "Cancer surgery", "Palliative care"],
  },
  {
    slug: "women-child",
    name: "Mother & Child",
    short: "Obstetrics, gynaecology, neonatology and paediatrics",
    img: IMG("1631217868264-e5b90bb7e133"),
    blurb:
      "Private birthing suites, a Level III NICU one floor away, and a paediatric emergency with its own entrance. Lactation consultants visit every new mother before discharge.",
    treats: ["High-risk pregnancy", "Painless delivery", "Level III NICU", "Paediatric emergency", "Fertility clinic"],
  },
  {
    slug: "gastro",
    name: "Digestive Health",
    short: "Gastroenterology, hepatology and GI surgery",
    img: IMG("1576091160550-2173dba999ef"),
    blurb:
      "An advanced endoscopy suite handles over 40 procedures a day. Liver specialists and GI surgeons share a single clinic, so you never have to repeat your history.",
    treats: ["Endoscopy and colonoscopy", "Liver disease", "Laparoscopic surgery", "Pancreas and biliary care", "Bariatric surgery"],
  },
  {
    slug: "kidney",
    name: "Kidney & Urology",
    short: "Nephrology, dialysis, urology and transplant",
    img: IMG("1582719471384-894fbb16e074"),
    blurb:
      "A 32-station dialysis unit open from 6 am to midnight, and a transplant programme that has completed more than 400 kidney transplants.",
    treats: ["Dialysis", "Kidney transplant", "Kidney stone laser surgery", "Prostate care", "Urological cancers"],
  },
  {
    slug: "emergency",
    name: "Emergency & Trauma",
    short: "24-hour emergency, trauma and critical care",
    img: IMG("1600959907703-125ba1374a12"),
    blurb:
      "A 28-bed emergency department staffed by emergency physicians round the clock, with a trauma bay, a helipad and 12 advanced life-support ambulances across the city.",
    treats: ["Trauma resuscitation", "Advanced life-support ambulances", "Poison and burns care", "84-bed critical care", "Helipad transfers"],
  },
  {
    slug: "dental",
    name: "Dental & Face",
    short: "Dentistry, oral and maxillofacial surgery",
    img: IMG("1629909613654-28e377c37b09"),
    blurb:
      "From a routine clean to jaw reconstruction after an accident. Six dental chairs, a digital scanner, and an in-house lab for crowns and aligners.",
    treats: ["Implants", "Root canal treatment", "Clear aligners", "Jaw surgery", "Children's dentistry"],
  },
];

const DOCTORS = [
  { name: "Dr. Meera Kulkarni", dept: "cardiology", role: "Director, Interventional Cardiology", exp: 24, img: IMG("1559839734-2b71ea197ec2", 700), langs: "English, Marathi, Hindi", days: "Mon to Fri", edu: "MD, DM Cardiology (AIIMS Delhi)" },
  { name: "Dr. Arjun Deshpande", dept: "neuro", role: "Senior Consultant, Neurosurgery", exp: 18, img: IMG("1612349317150-e413f6a5b16d", 700), langs: "English, Marathi", days: "Mon, Wed, Fri", edu: "MS, MCh Neurosurgery (NIMHANS)" },
  { name: "Dr. Kavya Iyer", dept: "women-child", role: "Consultant, Obstetrics & Gynaecology", exp: 14, img: IMG("1614608682850-e0d6ed316d47", 700), langs: "English, Tamil, Hindi", days: "Tue to Sat", edu: "MS OBG, FRCOG (London)" },
  { name: "Dr. Daniel Fernandes", dept: "emergency", role: "Head, Emergency Medicine", exp: 16, img: IMG("1622253692010-333f2da6031d", 700), langs: "English, Konkani, Hindi", days: "Rotating shifts", edu: "MD Emergency Medicine, FACEM" },
  { name: "Dr. Naledi Okafor", dept: "oncology", role: "Consultant, Medical Oncology", exp: 12, img: IMG("1651008376811-b90baee60c1f", 700), langs: "English, French", days: "Mon to Thu", edu: "MD, DM Oncology (Tata Memorial)" },
  { name: "Dr. Sofia Mehra", dept: "ortho", role: "Consultant, Joint Replacement", exp: 11, img: IMG("1594824476967-48c8b964273f", 700), langs: "English, Hindi, Punjabi", days: "Mon, Thu, Sat", edu: "MS Ortho, Fellowship Arthroplasty (Germany)" },
  { name: "Dr. Kwame Adeyemi", dept: "kidney", role: "Consultant, Nephrology & Transplant", exp: 13, img: IMG("1666887360742-974c8fce8e6b", 700), langs: "English", days: "Tue, Wed, Fri", edu: "MD, DNB Nephrology" },
  { name: "Dr. Rohan Patwardhan", dept: "cardiology", role: "Senior Consultant, Cardiac Surgery", exp: 22, img: null, langs: "English, Marathi", days: "Mon to Fri", edu: "MS, MCh CTVS (KEM Mumbai)" },
  { name: "Dr. Ananya Rao", dept: "neuro", role: "Consultant, Neurology & Stroke", exp: 10, img: null, langs: "English, Kannada, Hindi", days: "Mon to Sat", edu: "MD, DM Neurology" },
  { name: "Dr. Imran Shaikh", dept: "gastro", role: "Director, Gastroenterology", exp: 20, img: null, langs: "English, Hindi, Urdu", days: "Mon to Fri", edu: "MD, DM Gastroenterology (PGI Chandigarh)" },
  { name: "Dr. Priya Nair", dept: "women-child", role: "Consultant, Neonatology", exp: 9, img: null, langs: "English, Malayalam", days: "Mon to Sat", edu: "MD Paediatrics, DM Neonatology" },
  { name: "Dr. Vikram Joshi", dept: "ortho", role: "Consultant, Spine & Sports Injury", exp: 15, img: null, langs: "English, Marathi, Hindi", days: "Tue, Thu, Sat", edu: "MS Ortho, Fellowship Spine (Singapore)" },
  { name: "Dr. Sneha Gokhale", dept: "oncology", role: "Consultant, Radiation Oncology", exp: 8, img: null, langs: "English, Marathi", days: "Mon to Fri", edu: "MD Radiation Oncology" },
  { name: "Dr. Farah Siddiqui", dept: "dental", role: "Consultant, Oral & Maxillofacial Surgery", exp: 12, img: null, langs: "English, Hindi", days: "Mon, Wed, Sat", edu: "BDS, MDS Maxillofacial Surgery" },
  { name: "Dr. Aditya Kale", dept: "gastro", role: "Consultant, GI & Bariatric Surgery", exp: 14, img: null, langs: "English, Marathi", days: "Wed to Sat", edu: "MS, FMAS, Fellowship Bariatrics" },
  { name: "Dr. Leela Thomas", dept: "kidney", role: "Consultant, Urology", exp: 17, img: null, langs: "English, Malayalam, Hindi", days: "Mon, Tue, Thu", edu: "MS, MCh Urology" },
];

const FACILITIES = [
  { name: "Robotic surgery suite", text: "Two robotic platforms for joint, urology and cancer surgery, with smaller cuts and shorter stays.", img: IMG("1551190822-a9333d879b1f") },
  { name: "Hybrid operating theatres", text: "14 modular theatres with laminar airflow, including two hybrid rooms with built-in imaging.", img: IMG("1516549655169-df83a0774514") },
  { name: "84-bed critical care", text: "Medical, surgical, cardiac and neuro ICUs, each with a 1:1 nurse ratio for ventilated patients.", img: IMG("1504813184591-01572f98c85f") },
  { name: "Imaging centre", text: "3 Tesla MRI, 256-slice CT, PET-CT and digital mammography, open until 11 pm.", img: IMG("1581595219315-a187dd40c322") },
  { name: "Clinical laboratory", text: "NABL-accredited lab running 1,800 tests, with most routine reports on your phone within 6 hours.", img: IMG("1527613426441-4da17471b66d") },
  { name: "Private rooms & wards", text: "420 beds, from shared wards to private suites with a sofa bed for one family member.", img: IMG("1538108149393-fbbd81895907") },
  { name: "24-hour pharmacy", text: "In-house pharmacy on the ground floor, with home delivery of repeat prescriptions across Pune.", img: IMG("1587854692152-cbe660dbde88") },
  { name: "Ambulance network", text: "12 advanced life-support ambulances stationed across the city, plus a rooftop helipad.", img: IMG("1600959907703-125ba1374a12") },
];

const STORIES = [
  { quote: "I came in at 2 am with chest pain and was in the cath lab before my son had finished parking the car. Dr. Kulkarni drew me a picture of my own heart the next morning so I understood what they had done.", who: "Suresh Pawar, 61", what: "Angioplasty, Heart & Vascular" },
  { quote: "Our daughter spent 19 days in the NICU. The nurses taught us how to hold her through the wires, and someone always picked up the phone at night.", who: "Ritika and Aman Sethi", what: "Level III NICU, Mother & Child" },
  { quote: "Two weeks after my knee replacement I walked to the vegetable market on my own. The physiotherapist still messages me to check on my exercises.", who: "Lata Bhosale, 68", what: "Robotic knee replacement, Bone & Joint" },
];

const PACKAGES = [
  { name: "Essential health check", price: "2,499", for: "Adults under 40", items: ["Complete blood count", "Blood sugar and HbA1c", "Lipid and thyroid profile", "Liver and kidney function", "Physician consultation"] },
  { name: "Comprehensive health check", price: "6,999", for: "Adults over 40", featured: true, items: ["Everything in Essential", "ECG and 2D echo", "Treadmill stress test", "Chest X-ray and abdominal ultrasound", "Cardiologist and dietitian consult"] },
  { name: "Senior care check", price: "9,499", for: "Adults over 60", items: ["Everything in Comprehensive", "Bone density scan", "Eye and hearing tests", "Memory screening", "Geriatrician consultation"] },
];

const deptName = (slug) => (DEPARTMENTS.find((d) => d.slug === slug) || {}).name || "";
