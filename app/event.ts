export const event = {
  series: "SLCR Knowledge Colloquium · Series 2",
  theme: "Water Resource Management and Environmental Sustainability",
  date: "03–04 December 2026",
  start: "2026-12-03T09:00:00+05:30",
  end: "2026-12-04T17:00:00+05:30",
  venue: "Dev & Vardhana Lecture Hall Complex",
  campus: "IIT (BHU), Varanasi",
  registration: "https://forms.gle/MfKXasXbhE66E3kT9",
  // Replace with your live Google Drive folder URL when the photo album is ready.
  photosUrl: "https://drive.google.com/drive/folders/REPLACE_WITH_PHOTO_FOLDER_ID",
  directions: "https://www.google.com/maps/search/?api=1&query=Lecture+Theatre%2C+Dev+%26+Vardhana+Goswami+Lecture+Hall+Complex%2C+IIT+%28BHU%29+Varanasi&query_place_id=ChIJSyrB3X8xjjkRT6WzqW-C7c0",
  mapEmbed: "https://www.google.com/maps?hl=en&output=embed&q=25.25818032213453%2C82.99354042922239&z=18",
};

export const speakers = [
  ["jorg-rinklebe", "Prof. Jörg Rinklebe", "University of Wuppertal", "Germany", "Online"],
  ["siddhartha-roy", "Prof. Siddhartha Roy", "Rutgers University", "USA"],
  ["alon-shepon", "Prof. Alon Shepon", "Tel Aviv University", "Israel", "Online"],
  ["jesper-pedersen", "Dr. Jesper Skov B. Pedersen", "Aarhus University", "Denmark", "Online"],
  ["maliha-ashraf", "Dr. Maliha Ashraf", "King Faisal University", "Saudi Arabia", "Online"],
  ["santosh-thampi", "Prof. Santosh G. Thampi", "NIT Calicut", "India"],
  ["sb-dwivedi", "Prof. S. B. Dwivedi", "IIT (BHU), Varanasi", "India"],
  ["v-srinivasan", "Prof. Venkatehwaran Srinivasan", "IIT Madras", "India"],
  ["ysr-rao", "Dr. YSR Rao", "NIH Roorkee", "India", "Online"],
  ["rs-singh", "Prof. R. S. Singh", "IIT (BHU), Varanasi", "India"],
  ["purnendu-bose", "Prof. Purnendu Bose", "IIT Kanpur", "India"],
  ["bhaskar-deka", "Prof. Bhaskar J. Deka", "IIT Roorkee", "India", "Online"],
  ["akash-tiwari", "Dr. Akash Tiwari", "SLCR, IIT (BHU), Varanasi", "India"],
  ["shushobhit-chaudhary", "Dr. Shushobhit Chaudhary", "IIT (ISM) Dhanbad", "India", "Online"],
  ["swatantra-singh", "Prof. Swatantra Pratap Singh", "IIT Bombay", "India", "Online"],
] as const;

export const committee = [
  { role: "Patron", members: [
    ["amit-patra", "Prof. Amit Patra", "Director, IIT (BHU), Varanasi"],
    ["rajiv-mittal", "Shree Rajiv Kumar Mittal", "Director General, NMCG"],
  ] },
  { role: "Chairperson", members: [
    ["rajesh-kumar", "Prof. Rajesh Kumar", "Dean R&D, IIT (BHU), Varanasi"],
    ["nalin-srivastava", "Shree Nalin Kumar Srivastava", "Deputy Director General, NMCG"],
  ] },
  { role: "Co-Chairperson", members: [
    ["dheeraj-joshi", "Shree Dheeraj Joshi", "Director, NMCG"],
    ["krishna-pathak", "Prof. Krishna Kant Pathak", "Head, Dept. of Civil Engineering, IIT (BHU)"],
  ] },
  { role: "Convenor", members: [
    ["anurag-ohri", "Prof. Anurag Ohri", "Professor, Civil Engineering, SLCR, IIT (BHU)"],
  ] },
  { role: "Organising Secretary and Co-Ordinator", members: [
    ["rahul-singh", "Dr. Rahul Singh", "Assistant Professor, Civil Engineering, IIT (BHU)"],
    ["harsimran-kaur", "Dr. Harsimran Kaur", "Assistant Professor, Civil Engineering, IIT (BHU)"],
  ] },
  { role: "Co-Convenor", members: [
    ["shweta-singh", "Dr. Shweta Singh", "Assistant Professor, Civil Engineering, IIT (BHU)"],
    ["rajhans-negi", "Dr. Rajhans Negi", "Assistant Professor, Civil Engineering, IIT (BHU)"],
    ["shreyans-jain", "Dr. Shreyans Jain", "Associate Professor, Civil Engineering, IIT (BHU)"],
  ] },
] as const;

type TeamMember = { key: string; name: string; position: string; photo: string };

export const adminTeam: readonly TeamMember[] = [
  { key: "chandan-singh", name: "Chandan Singh", position: "Senior Project Manager, SLCR", photo: "chandan.jpg" },
];

export const organizingTeam: readonly TeamMember[] = [
  { key: "gaurav-kumar", name: "Gaurav Kumar", position: "SLCR, IIT (BHU)", photo: "gaurav.jpg" },
  { key: "adarsh-tiwari", name: "Adarsh Tiwari", position: "Research Scholar, IIT (BHU)", photo: "Adarsh.jpg" },
  { key: "anushika-kumari", name: "Anushika Kumari", position: "Research Scholar, IIT (BHU)", photo: "Anushika.jpg" },
];

export const organizingCrew: readonly TeamMember[] = [
  { key: "amrish-kumar", name: "Amrish Kumar", position: "Research Scholar, IIT (BHU)", photo: "Amrish.jpg" },
  { key: "pooja-yadav", name: "Pooja Yadav", position: "Research Scholar, IIT (BHU)", photo: "pooja.jpg" },
  { key: "omkaran", name: "Omkaran", position: "Research Scholar, IIT (BHU)", photo: "Omkaran.jpg" },
];

type Entry = readonly [time: string, title: string, byline?: string, sessionMode?: "Online" | "Offline"];
type Group = { title: string; label: string; entries: readonly Entry[] };
type ProgrammeItem = Group | { entry: Entry };

export const programme: readonly { date: string; number: string; format: string; items: readonly ProgrammeItem[] }[] = [
  {
    date: "Thursday, 03 December", number: "Day 1", format: "Registration from 8:30 AM",
    items: [
      { entry: ["8:30–9:00 AM", "On-site registration"] },
      { label: "Opening", title: "Inaugural session", entries: [
        ["9:00–10:00 AM", "Opening Remark", "Honorable Director, IIT (BHU) Varanasi"],
        ["9:00–10:00 AM", "Address By", "Dean R&D, IIT (BHU)"],
        ["9:00–10:00 AM", "Address By", "Head, Dept. of Civil Engineering, IIT (BHU)"],
        ["9:00–10:00 AM", "Address By", "Dr. Harsimran Kaur, PI, SLCR, IIT (BHU) Varanasi"],
        ["9:00–10:00 AM", "Address By", "Prof. Purnendu Bose, IIT Kanpur (Guest of Honour)"],
      ] },
      { entry: ["10:00–10:30 AM", "High tea break"] },
      { label: "Plenary", title: "Plenary session", entries: [
        ["10:30–10:45 AM", "Address", "Shri Nalin Kumar Srivastava · Deputy Director General, NMCG"],
        ["10:45–11:00 AM", "Way Forward", "Shri Dheeraj Joshi · Director, NMCG"],
      ] },
      { label: "Session I", title: "Remote Sensing and GIS Application and River–Aquifer Exchanges", entries: [
        ["11:00–11:35 AM", "Bridging the Data Gap: Geoinformatics for Environmental Monitoring, Infrastructure Safety and Disaster Management", "Prof. Santosh G. Thampi · NIT Calicut"],
        ["11:35 AM–12:10 PM", "Decision Support System for Water Resource Management", "Dr. Akash Tiwari · SLCR, IIT (BHU), Varanasi"],
        ["12:10–12:45 PM", "Managed aquifer recharge site identification constraints from walk-TEM and Floa-TEM: A case study of Varuna basin", "Prof. S. B. Dwivedi · IIT (BHU), Varanasi"],
      ] },
      { entry: ["12:45–2:30 PM", "Lunch break"] },
      { label: "Session II", title: "Managed Aquifer Recharge and River–Aquifer Exchanges", entries: [
        ["2:30–3:10 PM", "Spatiotemporal Reliability and Hydrological Utility of Satellite-Based Rainfall Estimates", "Dr. Shushobhit Chaudhary · IIT (ISM) Dhanbad", "Online"],
        ["3:10–3:40 PM", "Managed Aquifer Recharge and River–Aquifer Exchanges", "Prof. Venkatehwaran Srinivasan · IIT Madras"],
        ["3:40–4:15 PM", "Modeling Stream–Aquifer Interaction for RBF Well", "Dr. YSR Rao · NIH Roorkee", "Online"],
      ] },
      { entry: ["4:15–5:00 PM", "Panel discussion and closing remarks"] },
    ],
  },
  {
    date: "Friday, 04 December", number: "Day 2", format: "First session at 9:30 AM",
    items: [
      { label: "Session III", title: "Advanced Water Remediation Technologies", entries: [
        ["9:30–10:05 AM", "Electroconductive Membranes: Redefining the Selectivity–Permeability Paradigm for Desalination and Wastewater Treatment", "Prof. Swatantra Pratap Singh · IIT Bombay", "Online"],
        ["10:05–10:40 AM", "Augmenting COD-to-Sulfate ratio in tannery effluent concentrated via direct ultrafiltration: Process optimization and membrane performance evaluation", "Prof. Purnendu Bose · IIT Kanpur"],
        ["10:40–11:15 AM", "Microbial Fuel Cell (MFC): Electricity Production along with Waste Management", "Prof. R. S. Singh · IIT (BHU), Varanasi"],
        ["11:15–11:50 AM", "Lecture title to be announced", "Prof. Bhaskar J. Deka · IIT Roorkee", "Online"],
        ["11:50 AM–12:25 PM", "Emerging Contaminants and Groundwater Sustainability: Rethinking the future of Water Security", "Dr. Maliha Ashraf · King Faisal University", "Online"],
      ] },
      { entry: ["12:30–1:45 PM", "Lunch break"] },
      { label: "Session IV", title: "Water and Food Security", entries: [
        ["2:00–2:35 PM", "Advanced and Sustainable Technologies for Pollution Control of Soil and Water", "Prof. Jörg Rinklebe · University of Wuppertal", "Online"],
        ["2:35–3:10 PM", "Lecture title to be announced", "Dr. Jesper Skov B. Pedersen · Aarhus University", "Online"],
        ["3:10–3:45 PM", "Imagining sustainable food system transitions", "Prof. Alon Shepon · Tel Aviv University", "Online"],
        ["3:45–4:20 PM", "Preventing Lead (Pb) Contamination in Rural Water Systems in Low- and Middle-Income Countries: An Implementation Science Case Study from Ghana", "Prof. Siddhartha Roy · Rutgers University"],
      ] },
      { entry: ["4:20–5:00 PM", "Valedictory session", "Formal vote of thanks followed by group photographs"] },
    ],
  },
];
