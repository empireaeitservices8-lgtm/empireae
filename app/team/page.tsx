import type { Metadata } from "next";
import TeamParallaxScene, { type TeamMember } from "./TeamParallaxScene";

export const metadata: Metadata = {
  title: "Team | Empire",
  description:
    "Meet the Empire team in an interactive Three.js Parallax Barrier 3D bubble experience.",
};

const TEAM_MEMBERS: TeamMember[] = [
  { id: "bijin-mohan", name: "Bijin Mohan", role: "Business Development Manager", department: "Business", src: "/PHOTO-ONE/bijin.jpg" },
  { id: "sayooj-deepak", name: "Sayooj Deepak M", role: "Digital Marketing Manager", department: "Marketing", src: "/PHOTO-ONE/sayooj.png" },
  { id: "meera-m", name: "Meera M", role: "Sr. Graphic Designer", department: "Design", src: "/PHOTO-ONE/meera.jpg" },
  { id: "sreelakshmi", name: "Sreelakshmi", role: "Project Coordinator", department: "Engineering", src: "/PHOTO-ONE/sreelakshmi.jpeg" },
  { id: "shyamil-k-v", name: "Shyamil K V", role: "Accountant & Finance", department: "Operations", src: "/PHOTO-ONE/shyamil.jpg" },
  { id: "nidheesh-krishna", name: "Nidheesh Krishna N", role: "Flutter Developer", department: "Engineering", src: "/PHOTO-ONE/nidhesh.jpg" },
  { id: "jaffar", name: "Jaffar", role: "Odoo Developer", department: "Engineering", src: "/PHOTO-ONE/jaffar.jpg" },
  { id: "silpa-raji", name: "Silpa Raji", role: "Content Creator", department: "Content Creator", src: "/PHOTO-ONE/silpa.jpg" },
  { id: "muhammed-nabeel", name: "Muhammed Nabeel", role: "Python Developer", department: "Engineering", src: "/PHOTO-ONE/nabeel.jpg" },
  { id: "aslam-k-m", name: "Aslam K M", role: "Flutter Developer", department: "Engineering", src: "/PHOTO-ONE/aslam.jpg" },
  { id: "alen-shaji", name: "Alen Shaji", role: "Operations Assistant", department: "Operations", src: "/PHOTO-ONE/alan.jpg" },
  // BUSINESS
  { id: "gayathri-harsha", name: "Gayathri Harsha M", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/gayatri.jpg" },
  { id: "arathy", name: "Arathydevi P M", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/arathy.jpeg" },
  { id: "sayed-ali", name: "Sayed Ali", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/sayeed.jpg" },
  { id: "arun", name: "Arun Mathew", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/arun.jpeg" },
  { id: "akash", name: "Akash P", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/akash.jpeg" },
  { id: "arjun", name: "Arjun Vinod S", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/arjun.jpeg" },
  { id: "adithya-murali", name: "Adithya Murali", role: "Business Development Executive", department: "Business", src: "/PHOTO-ONE/adithya.jpeg" },
  // DESIGN
  { id: "alpha-nelson", name: "Alpha Nelson", role: "Graphic Designer", department: "Design", src: "/PHOTO-ONE/alpha.jpg" },
  { id: "arya-p-u", name: "Arya P U", role: "Graphic Designer", department: "Design", src: "/PHOTO-ONE/arya.jpg" },
  // ODOO
  { id: "akhil-sabu", name: "Akhil Sabu", role: "Odoo Developer", department: "Engineering", src: "/PHOTO-ONE/akhil.jpg" },
  { id: "adithya", name: "Adithya", role: "Odoo Functional Consultant", department: "Engineering", src: "/PHOTO-ONE/adithya.jpg" },
  { id: "abeya", name: "Abeya", role: "Odoo Developer", department: "Engineering", src: "/PHOTO-ONE/abeya.jpg" },
  { id: "sinan", name: "Sinan", role: "Odoo Developer", department: "Engineering", src: "/PHOTO-ONE/sinan.jpg" },
  // ENGINEERING
  { id: "sonamol-c-m", name: "Sonamol C M", role: "Backend Developer", department: "Engineering", src: "/PHOTO-ONE/sona.jpg" },
  { id: "afna", name: "Afna", role: "Python Developer", department: "Engineering", src: "/PHOTO-ONE/afna.jpeg" },
  { id: "athulya", name: "Athulya", role: "Python Developer", department: "Engineering", src: "/PHOTO-ONE/athulya.jpeg" },
  { id: "sana", name: "Sana", role: "Python Developer", department: "Engineering", src: "/PHOTO-ONE/sana.jpeg" },
  { id: "jemson-jacob", name: "Jemson Jacob", role: "Flutter Developer", department: "Engineering", src: "/PHOTO-ONE/jemson.jpg" },
  { id: "nicy-K-kabir", name: "Nicy K kabir", role: "Flutter Developer", department: "Engineering", src: "/PHOTO-ONE/nicy.jpg" },
  { id: "abin", name: "Abin CS", role: "Software Developer", department: "Engineering", src: "/PHOTO-ONE/abinn.jpeg" },
  { id: "rameesa", name: "Rameesa Bava", role: "Software Developer", department: "Engineering", src: "/PHOTO-ONE/rameesa.png" },
  { id: "teffin", name: "Teffin Bose", role: "Software Developer", department: "Engineering", src: "/PHOTO-ONE/teffin.png" },
  { id: "krishnendu", name: "Krishnendu P Dinesh", role: "Software Developer", department: "Engineering", src: "/PHOTO-ONE/krishnendu.png" },
  { id: "athmaja", name: "Athmaja V", role: "Software Developer", department: "Engineering", src: "/PHOTO-ONE/athmaja.png" },
  // AI
  { id: "nashma", name: "Nashma", role: "AI Developer", department: "Engineering", src: "/PHOTO-ONE/nashma.jpeg" },
  { id: "manas", name: "Maanas", role: "AI Developer", department: "Engineering", src: "/PHOTO-ONE/manas.jpeg" },
  // MARKETING
  { id: "nandana", name: "Nandana KM", role: "Digital Marketing Executive", department: "Marketing", src: "/PHOTO-ONE/nandana.jpg" },
  { id: "arjun-shaji", name: "Arjun Shaji", role: "Digital Marketing Executive", department: "Marketing", src: "/PHOTO-ONE/arjun.png" },
  { id: "aswathy-v", name: "Aswathy V", role: "Digital Marketing Executive", department: "Marketing", src: "/PHOTO-ONE/ashwathy.jpg" },
  { id: "soji", name: "Soji Kurian", role: "Digital Marketing Executive", department: "Marketing", src: "/PHOTO-ONE/soji.png" },
  // OPERATIONS
  { id: "anasree", name: "Anasree", role: "Operations Executive", department: "Operations", src: "/PHOTO-ONE/anasree.jpeg" },
  // QA
  { id: "raina-ranjan", name: "Raina Ranjan", role: "Software QA Tester", department: "QA", src: "/PHOTO-ONE/raina.jpg" },
  { id: "shilpa-p-r", name: "Shilpa P R", role: "Software QA Tester", department: "QA", src: "/PHOTO-ONE/shilpa.jpg" },
  { id: "parvathy", name: "Parvathy", role: "Software QA Tester", department: "QA", src: "/PHOTO-ONE/parvathy.jpeg" },
  { id: "vismaya", name: "Vismaya", role: "Software QA Tester", department: "QA", src: "/PHOTO-ONE/vismaya.jpeg" },
];

export default function TeamPage() {
  return <TeamParallaxScene members={TEAM_MEMBERS} />;
}
