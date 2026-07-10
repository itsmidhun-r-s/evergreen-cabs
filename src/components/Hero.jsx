import { useState, useRef, useEffect } from "react";
import {
  FaCarSide,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaRoute,
  FaClock,
} from "react-icons/fa";

import homecab from "../assets/homecab.png";
import homecab1 from "../assets/homecab1.png";
import homecab2 from "../assets/homecab2.png";
import homecab3 from "../assets/home cab3.png";
import homecab4 from "../assets/homecab4.png";
import homecab5 from "../assets/homecab5.png";
import hero2 from "../assets/hero2.png";
import hero1 from "../assets/hero1.png";

import cancellationImg from "../assets/cancellation.png";
import payDriverImg from "../assets/pay driver.png";
import pricesImg from "../assets/prices.png";

const HERO_BACKGROUNDS = [homecab, homecab1, homecab2, homecab3, homecab4, homecab5];

const VEHICLE_RATES = {
  "Sedan (Dzire/Etios)": { rate: 17, base: 300, icon: "🚗" },
  "SUV (Innova Crysta)": { rate: 22, base: 400, icon: "🚙" },
};


const RAW_LOCATIONS = [
  "Adikesava Perumal Temple", "Aduthurai", "Adyar", "Agastheeswaram", "Agastheeswaram Bus Stand", "Agastheeswaram Junction",
  "Alagar Kovil", "Alancholai", "Alancode", "Alancode Junction", "Alangulam", "Aloor",
  "Aloor Bus Stand", "Aloor East", "Aloor Junction", "Aloor Market", "Aloor West", "Alur",
  "Ambasamudram", "Ambattur", "Ambur", "Ammandi Vilai", "Ammandivilai", "Ananthanadarkudy",
  "Andarkulam", "Anducode", "Anjugramam", "Anjugramam Bus Stand", "Anjugramam Junction", "Anna Nagar",
  "Annanagar", "Annur", "Anthiyur", "Arakkonam", "Aralvaimozhi", "Aralvaimozhi Bus Stand",
  "Aralvaimozhi Railway Station", "Arani", "Aranthangi", "Aravakurichi", "Arcot", "Ariyalur",
  "Ariyankuppam", "Ariyurkonam", "Arudesam", "Arudesam Junction", "Arumanai", "Arumanai Bus Stand",
  "Arumanai Market", "Arumanalloor", "Arumanallur East", "Arumanallur West", "Arunachaleswarar Temple", "Aruppukottai",
  "Aruvikkarai", "Aruvippuram", "Asaripallam", "Asaripallam Medical College", "Ashok Nagar", "Athankarai",
  "Athencode", "Attoor", "Attur", "Auroville", "Avadi", "Avalanche",
  "Avaniyapuram", "Avinashi", "Avudaiyarkoil", "Ayiramvilai", "Ayyanar Falls", "Ayyanparai",
  "Azhagappapuram", "Azhagiapandipuram", "Azhagiyamandapam", "Azhagiyamandapam Junction", "Azhakiyapuram", "Balamore",
  "Balamore Estate", "Balamore Junction", "Balaramapuram", "Bargur Hills", "Batlagundu", "Beach Road Nagercoil",
  "Berijam Lake", "Besant Nagar", "Bethany Nagar", "Bethesda Puram", "Bhagavathi Amman Temple", "Bhavani",
  "Bhoothapandy Market", "Bhuvanagiri", "Big Temple", "Bodinayakanur", "Boothapandi", "Boothapandi Bus Stand",
  "Boothapandi Junction", "Botanical Garden", "Brihadeeswarar Temple", "Cape Road", "Carmel Nagar", "Carmelpuram",
  "Chandavilai", "Chavara", "Chemmankudy", "Chempakaramanputhur", "Chempanvilai", "Chengalpattu",
  "Chengam", "Chenkavilai", "Chennai", "Chennimalai", "Cheranmahadevi", "Cherupalloor",
  "Chetpet", "Chettikulam", "Chettinad", "Chettithoppu", "Cheyyar", "Cheyyur",
  "Chidambaram", "Chinnamanur", "Chinnamuttom", "Chinnamuttom Beach", "Chinnamuttom Harbour", "Chinnathurai",
  "Chinnathurai Beach", "Chinnavilai", "Chitharal", "Chitharal Jain Temple", "Chitharal Junction", "Choozhal",
  "Chromepet", "Chullimanoor", "Chunkankadai", "Coakers Walk", "Coimbatore", "Colachel",
  "Colachel Beach", "Colachel Bus Stand", "Colachel Church", "Colachel Harbour", "Colachel Market", "Colachel Port",
  "Collector Office Junction", "College Road Nagercoil", "Coonoor", "Court Road", "Courtallam", "Cuddalore",
  "Cumbum", "Darasuram", "Derik Junction", "Derisanamcope", "Devakottai", "Devipattinam",
  "Dhanushkodi", "Dharapuram", "Dindigul", "Doddabetta", "Duthie School Road", "DVD School Nagercoil",
  "East Kottar", "East Manakudy", "East Nagercoil", "Eathamozhi", "ECR", "Edaicode",
  "Edalakudy", "Edappadi", "Egmore", "Elanthavilai", "Elavuvilai", "Emerald Lake",
  "Enayam", "Enayam Beach", "Enayam Harbour", "Enayam Puthenthurai", "Eraniel", "Eraniel Market",
  "Eraniel Railway Station", "Eranthur", "Eratchakulam", "Eraviputhenthurai", "Eravoor", "Erayumanthurai",
  "Erode", "Erumbukadu", "Esakkiamman Koil", "Esanthimangalam", "Ettayapuram", "Ezhudesam",
  "Friday Market", "Ganapathipuram", "Ganapathipuram Beach", "Ganapathipuram Junction", "Gandhi Mandapam", "Gandhipuram",
  "Gangaikonda Cholapuram", "Gangavalli", "Gingee", "Gingee Fort", "Gobichettipalayam", "Gudalur",
  "Gudiyatham", "Guduvanchery", "Guindy", "Gummidipoondi", "Hindu College Nagercoil", "Hindu College Road",
  "Idaikkode", "Idaivilagam", "Idaivilai", "Ilankadai", "Ilavuvilai", "Ilayangudi",
  "Iraviputhenthurai", "Irenipuram", "Irulappapuram", "Isha Yoga Center", "Ittakaveli", "Jayankondam",
  "Kadayal", "Kadayal Junction", "Kadayal Market", "Kadayanallur", "Kadiapattinam", "Kadiyapattinam",
  "Kakkottai", "Kalakkad", "Kalasapakkam", "Kalikesam", "Kaliyakkavilai", "Kaliyakkavilai Bus Stand",
  "Kaliyakkavilai Check Post", "Kaliyakkavilai Market", "Kaliyakkavilai Railway Station", "Kaliyal", "Kaliyal Junction", "Kalkulam",
  "Kalladimamoodu", "Kalladivilai", "Kallakurichi", "Kallanai Dam", "Kallukootam", "Kallukootam Junction",
  "Kallupalam", "Kalluvilai", "Kamaraj Nagar", "Kanakkankadu", "Kanchipuram", "Kandankarai",
  "Kandanvilai", "Kangeyam", "Kannankulam", "Kannanoor", "Kannattivilai", "Kanyakumari",
  "Kanyakumari Beach", "Kanyakumari Bus Stand", "Kanyakumari Ferry Point", "Kanyakumari Government Hospital", "Kanyakumari Lighthouse", "Kanyakumari New Bus Stand",
  "Kanyakumari Railway Station", "Kanyakumari Railway Station Road", "Kanyakumari Sunrise View Point", "Kanyakumari Sunset View Point", "Kanyakumari Temple Road", "Kappivilai",
  "Kappiyar Junction", "Kappiyarai", "Kappukadu", "Karaikudi", "Karankadu", "Karavilagam",
  "Karavilai", "Karichal", "Karichivilai", "Karinkal", "Kariyanchanthi", "Karumpattur",
  "Karungal", "Karungal Bus Stand", "Karungal East", "Karungal Junction", "Karungal Market", "Karungal West",
  "Karur", "Karuvilagam", "Katpadi", "Kattathurai", "Kattimancode", "Kattukadai",
  "Kattupudur", "Kattuvilai", "Kavalkinaru", "Kavalkinaru Junction", "Kavalkinaru Market", "Kavathiyar",
  "Kavuvilai", "Kayalpattinam", "Keeranur", "Keeriparai", "Keeriparai Estate", "Keeriparai Forest",
  "Keesavanputhenthurai", "Keezha Agastheeswaram", "Keezha Asaripallam", "Keezha Boothapandi", "Keezha Colachel", "Keezha Kadiyapattinam",
  "Keezha Kaliyakkavilai", "Keezha Karungal", "Keezha Kollencode", "Keezha Kuzhithurai", "Keezha Marthandam", "Keezha Putheri",
  "Keezha Puthukadai", "Keezha Rajakkamangalam", "Keezha Ramanputhur", "Keezha Suchindram", "Keezha Thovalai", "Keezhkulam",
  "Keezhmidalam", "Keezhmidalam Beach", "Kelambakkam", "Kezhkulam", "Killiyoor", "Kirathoor",
  "Kodaikanal", "Kodali", "Kodanthurai", "Kodiakkarai", "Kodimunai", "Kodimunai Church",
  "Kodumudi", "Koduvanamthitta", "Koduvilai", "Kollencode", "Kollencode Beach", "Kollencode Junction",
  "Kollencode Market", "Kollencode Palace", "Kolli Hills", "Kombukkaranvilai", "Konam", "Konnam",
  "Koonamkara", "Koothanallur", "Koottalumoodu", "Koottappuli", "Kotagiri", "Kothanalloor",
  "Kothavilai", "Kottaicode", "Kottar", "Kottar Junction", "Kottar Market", "Kottar Police Station",
  "Kottar Railway Gate", "Kottar St Xavier Church", "Kottaram", "Kottaram Junction", "Kottavilai", "Kotticherry",
  "Kottilpadu", "Kovai Pudur", "Kovalam", "Kovalam Beach Kanyakumari", "Kovilpathu", "Kovilpatti",
  "Kovilvilai", "Kovilvilai East", "Koyambedu", "Krishnan Koil", "Krishnancoil", "Krishnarayapuram",
  "Kudankulam Road", "Kulappuram", "Kulasekaram", "Kulasekaram Bus Stand", "Kulasekaram Junction", "Kulasekaram Market",
  "Kulasekarapattinam", "Kulithalai", "Kumaracoil", "Kumaracoil Murugan Temple", "Kumarakovil", "Kumarankudi",
  "Kumarapuram", "Kumbakonam", "Kumily", "Kundrakudi", "Kunnathoor", "Kurichy",
  "Kurumbanai Beach", "Kurumpanai", "Kurunthencode", "Kurusady", "Kurusuvilai", "Kuruvikkadu",
  "Kuruvinatham", "Kuthalam", "Kuzhithurai", "Kuzhithurai Bridge", "Kuzhithurai Bus Stand", "Kuzhithurai Market",
  "Kuzhithurai Railway Station", "Lalgudi", "Leepuram", "Lovedale", "Madathattuvilai", "Madichal",
  "Madurai", "Madurantakam", "Mahabalipuram", "Malaicode", "Malayadi", "Manakudy",
  "Manakudy Beach", "Manakudy Bird Sanctuary", "Manakudy Bridge", "Manakudy Estuary", "Manamadurai", "Manapad",
  "Manapparai", "Manavalakurichi", "Mancode", "Mandaikadu", "Mandaikadu Beach", "Mandaikadu Bhagavathi Temple",
  "Mandaikadu Temple Road", "Mandapam", "Mangadu", "Mangarai", "Mangarai Junction", "Mangavilai",
  "Manimuthar Dam", "Manjalumoodu", "Mankad", "Mannargudi", "Mannoor", "Maraimalai Nagar",
  "Maranvilai", "Maravankudieruppu", "Marina Beach", "Marthandam", "Marthandam Bus Stand", "Marthandam Flyover",
  "Marthandam Junction", "Marthandam Market", "Marthandanthurai", "Marudhamalai", "Maruthancode", "Maruthoorkurichi",
  "Mathicode", "Mathur", "Mathur Aqueduct", "Mayiladuthurai", "Mecode", "Medavakkam",
  "Meenakshi Amman Temple", "Meenakshipuram", "Meenakshipuram Bus Stand", "Meghamalai", "Mekkamandapam", "Mela Agastheeswaram",
  "Mela Asaripallam", "Mela Boothapandi", "Mela Colachel", "Mela Kadiyapattinam", "Mela Kaliyakkavilai", "Mela Karungal",
  "Mela Kollencode", "Mela Kuzhithurai", "Mela Marthandam", "Mela Putheri", "Mela Puthukadai", "Mela Rajakkamangalam",
  "Mela Ramanputhur", "Mela Suchindram", "Mela Thovalai", "Melakrishnanputhur", "Melakrishnanputhur Junction", "Melamanakudy",
  "Melamanal", "Melancode", "Melavilai", "Melmidalam", "Melmidalam Beach", "Melpuram",
  "Melpuram Junction", "Melur", "Mettupalayam", "Mettur", "Mettur Dam", "Midalam",
  "Midalam Beach", "Minjur", "Mohanur", "Monday Market", "Monikettipottal", "Moolachal",
  "Moolakadai", "Mukkadal Dam", "Mulagumoodu", "Mulagumoodu Church", "Mulagumoodu Junction", "Mulavilai",
  "Mullanginavilai", "Mulloor", "Mulluvilai", "Munchirai", "Munchirai Junction", "Muppandal",
  "Muppandal Junction", "Muppandal Wind Farm", "Musiri", "Muttavilai", "Muttom", "Muttom Beach",
  "Muttom Harbour", "Muttom Junction", "Mylapore", "Manali","Nadutheri", "Nagapattinam", "Nagercoil",
  "Nagercoil Bus Stand", "Nagercoil Bypass", "Nagercoil Clock Tower", "Nagercoil Collector Office", "Nagercoil Court Road", "Nagercoil Junction",
  "Nagercoil Railway Station", "Nagercoil Town Railway Station", "Nagore", "Nallanvilai", "Nalloor", "Nalloor Junction",
  "Nallur", "Namakkal", "Namakkal Fort", "Nanguneri", "Narayanvilai", "Natham",
  "Nattalam", "Nattalam Junction", "Nedumangad Road", "Neduvilai", "Neduvilai East", "Needamangalam",
  "Neerodi", "Neerodi Beach", "Nesamony Nagar", "Nesapuram", "Nesarpuram", "Netta",
  "Netta Junction", "Neyveli", "Neyyattinkara", "Neyyoor", "Neyyoor Church", "Neyyoor CSI Hospital",
  "Neyyoor Hospital", "Neyyoor Junction", "Nilakottai", "Nilgiris", "Nochikadu", "North Kottaram",
  "North Manakudy", "North Parakkai", "North Soorankudi", "Odanvilai", "Oddanchatram", "Oluginasery",
  "Omalur", "OMR", "Oorambu", "Ooty", "Orathanadu", "Osaravilai",
  "Ottankadu", "Ottapidaram", "Ozhuginasery", "Pacode", "Padanthaalumoodu", "Padanthalumoodu",
  "Padmanabhapuram", "Padmanabhapuram Fort", "Padmanabhapuram Junction", "Padmanabhapuram Palace", "Painkulam", "Palamedu",
  "Palamkonam", "Palani", "Palapallam", "Palavilai", "Palayamkottai", "Palladam",
  "Pallam", "Pallamthurai", "Pallanvilai", "Pallavaram", "Pallipattu", "Pallivilai",
  "Palliyadi", "Palliyadi Junction", "Palliyadi Market", "Palliyadi Railway Station", "Paloor", "Paloor Junction",
  "Palugal", "Pamban", "Panavilai", "Panchalingapuram", "Pandarakulam", "Pannicode",
  "Pannivilai", "Panruti", "Papanasam", "Papanasam Falls", "Parakkai Bird Sanctuary", "Parakkai Junction",
  "Parakkai Lake", "Parakkai Temple", "Parakkode", "Paramakudi", "Paramathi Velur", "Parampankarai",
  "Parangipettai", "Paranvilai", "Parassala", "Parassala Bus Stand", "Parassala Market", "Parassala Railway Station",
  "Paruthivilai", "Parvathipuram", "Pathukani", "Pathukani Junction", "Pathukani View Point", "Pattukkottai",
  "Pazhavoor", "Pazhayar", "Pazhayar River Bridge", "Pechankuzhi", "Pechiparai", "Pechiparai Dam",
  "Pechiparai Dam View Point", "Pechiparai Junction", "Peelamedu", "Perambalur", "Perambur", "Periavilai",
  "Perinchivilai", "Periyakulam", "Perumkadavilai", "Perumpanai", "Perunchani Dam", "Perunchani Dam View Point",
  "Perunchani Junction", "Perundurai", "Peruvilai", "Peruvilai East", "Peruvilai Junction", "Peruvilai West",
  "Peyode", "Pichavaram", "Pilankalai", "Pillar Rocks", "Pillayarpatti", "Pioneer Kumaraswamy College",
  "Pollachi", "Polur", "Ponneri", "Poompuhar", "Poonamallee", "Poothurai",
  "Poothurai Beach", "Porur", "Pottalkulam", "Pottayadi", "Pottayvilai", "Pozhiyoor Border",
  "Puducherry", "Pudukadai Market", "Pudukottai", "Pugalur", "Puliyadi", "Puliyoor",
  "Puliyoorkurichi", "Punnai Nagar", "Puthalam", "Puthalam Junction", "Puthalam Salt Pans", "Puthenchanthai",
  "Puthenvilai", "Putheri", "Puthoor", "Puthukadai", "Puthukadai Bus Stand", "Puthukadai Fish Market",
  "Puthukadai Junction", "Puthukudieruppu", "Puthukudiyiruppu", "Pykara", "Radhapuram", "Rajakamangalamthurai",
  "Rajakkamangalam", "Rajakkamangalam Beach", "Rajakkamangalam Junction", "Rajapalayam", "Rajas Mall", "Rajavoor",
  "Ramanathapuram", "Ramanathapuram Palace", "Ramanputhur", "Ramanthurai", "Ramanthurai Beach", "Ramavarmanchirai",
  "Rameswaram", "Ranipet", "Rasipuram", "Red Hills", "Rock Beach", "Rockfort Temple",
  "Royapettah", "RS Puram", "Saibaba Colony", "Saidapet", "Salem", "Samayapuram",
  "Samithoppu", "Samiyar Madam", "Sangarankuzhi", "Sanguthurai", "Sanguthurai Beach", "Sanguthurai Beach Road",
  "Sankagiri", "Sankarankovil", "Sankarapuram", "Sannathi Street", "Sarakkalvilai", "Saralvilai",
  "Saravanampatti", "Sathanur Dam", "Sathyamangalam", "Sattur", "Scott Christian College", "Sembagaramanputhur",
  "Sendurai", "Sengodi", "Senji", "Senkulam", "Shenkottai", "Sholinganallur",
  "Sholinghur", "Sikkal", "Silver Beach", "Simon Nagar", "Singanallur", "Sirkazhi",
  "Sirumalai", "Siruvani", "Sittannavasal", "Sivaganga", "Sivakasi", "Sivanthipuram",
  "Sooriyacode", "Sothavilai Beach", "Sothavilai Beach Road", "South Kottaram", "South Parakkai", "South Soorankudi",
  "South Thamaraikulam", "South Thamaraikulam Junction", "Sriperumbudur", "Srirangam", "Srivaikuntam", "Srivilliputhur",
  "Suchindram", "Suchindram Bus Stop", "Suchindram Car Street", "Suchindram Temple Road", "Sulur", "Sundavilai",
  "Sunrise Point", "Sunset Point", "Suruli Falls", "Swamimalai", "T Nagar", "Tambaram",
  "Tenkasi", "Thadikarankonam", "Thadikarankonam East", "Thadikarankonam Forest Check Post", "Thadikarankonam West", "Thalakulam",
  "Thamaraikulam", "Thamaraikulam Junction", "Thanjavur", "Thanthonimalai", "Thanumalayan Temple", "Tharangambadi",
  "Thazhakudy", "Thekkady", "Thengampudur", "Thengamputhoor", "Thengamputhoor Junction", "Thengankuzhi",
  "Thengapattanam", "Thengapattanam Beach", "Thengapattanam Harbour", "Thengapattanam Junction", "Theni", "Therisanankoppu",
  "Theroor", "Theroor Bird Sanctuary", "Theroor Junction", "Theroor Lake", "Thickanamcode", "Thickurichy",
  "Thingal Nagar", "Thingal Nagar Bus Stand", "Thingal Nagar Market", "Thippiramalai", "Thirparappu", "Thirparappu Bus Stand",
  "Thirparappu Falls", "Thirparappu Temple", "Thirukadaiyur", "Thirumangalam", "Thirumayam", "Thirunainar Kurichi",
  "Thiruparappu Road", "Thirupparankundram", "Thiruthani Temple", "Thiruthuraipoondi", "Thiruvaiyaru", "Thiruvalluvar Statue",
  "Thiruvananthapuram", "Thiruvanmiyur", "Thiruvattar", "Thiruverumbur", "Thiruvidaicode", "Thiruvithamcode",
  "Thiruvithamcode Arappally", "Thollavilai", "Thoothoor", "Thoothoor Beach", "Thoothoor Church", "Thoothukudi",
  "Thoppur", "Thovalai", "Thovalai Bus Stand", "Thovalai Canal", "Thovalai East", "Thovalai Flower Market",
  "Thovalai Railway Station", "Thovalai West", "Thuckalay", "Thuckalay Bus Stand", "Thuckalay Market", "Thuckalay Police Station",
  "Thudiyalur", "Thuraiyur", "Tindivanam", "Tiruchendur", "Tiruchengode", "Tiruchirappalli",
  "Tirukoilur", "Tirunelveli", "Tirupattur", "Tiruppur", "Tiruttani", "Tiruvallur",
  "Tiruvannamalai", "Tiruvarur", "Tondiarpet", "Tower Junction", "Trichy", "Triplicane",
  "Trivandrum", "Tuticorin", "Uchimala", "Uchipuli", "Udayagiri Fort", "Udumalpet",
  "Ukkadam", "Ulundurpet", "Unnamalaikadai", "Unnamalaikadai Junction", "Usilampatti", "Uthiramerur",
  "Uthukuli", "Vadakku Soorankudi", "Vadakku Tamarakulam", "Vadapalani", "Vadasery", "Vadasery Christopher Bus Stand",
  "Vadasery Market", "Vadasery Omni Bus Stand", "Vadassery East", "Vadipatti", "Vadiveeswaram", "Vairavikulam",
  "Vaitheeswaran Koil", "Valangaiman", "Valankumaravilai", "Vallankumaranvilai", "Vallavilai", "Vallavilai Beach",
  "Valliyur", "Valparai", "Valukkamparai", "Vandavasi", "Vaniyakudi Beach", "Vaniyambadi",
  "Vanniyoor", "Variyoor", "Vattakottai Beach", "Vattakottai Fort", "Vattakottai Junction", "Vattakottai View Point",
  "Vazhapadi", "Vazhukkamparai", "Vedaranyam", "Vedasandur", "Veerapuli", "Veeyannoor",
  "Velachery", "Velankanni", "Vellakoil", "Vellamadam", "Vellamcode", "Vellichanthai",
  "Vellore", "Vembanoor", "Veppamoodu", "Verkilambi", "Verkilambi Junction", "Verkilambi Market",
  "Vettornimadam", "Vettumani", "Vilathurai", "Vilavancode", "Villianur", "Villukuri",
  "Villukuri Bus Stop", "Villukuri East", "Villukuri Junction", "Villukuri Market", "Villukuri West", "Villupuram",
  "Viralimalai", "Virani", "Viricode", "Virudhachalam", "Virudhunagar", "Vivekananda Kendra",
  "Vivekananda Nagar", "Vivekananda Rock Memorial", "Vivekanandapuram", "Walajabad", "Walajapet", "Washermanpet",
  "Watrap", "WCC Road", "West Kottaram", "West Manakudy", "West Neyyoor", "West Parakkai",
  "West Ramanputhur", "West Vadasery", "White Town", "Yelagiri", "Yercaud"
];

function normalizeLocations(list = RAW_LOCATIONS) {
  return [
    ...new Map(
      list
        .filter(Boolean)
        .map((place) => place.trim())
        .filter(Boolean)
        .map((place) => [place.toLowerCase(), place])
    ).values(),
  ].sort((a, b) => a.localeCompare(b));
}

const LOCATIONS = normalizeLocations();

function searchLocations(query, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return LOCATIONS
    .filter((place) => place.toLowerCase().includes(q))
    .sort((a, b) => {
      const aStarts = a.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.toLowerCase().startsWith(q) ? 0 : 1;
      return aStarts - bStarts || a.length - b.length;
    })
    .slice(0, limit)
    .map((name, index) => ({
      id: `location-${index}-${name}`,
      label: name,
      fullName: `${name}, Tamil Nadu, India`,
    }));
}



async function getCoords(place) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    place + ", Tamil Nadu, India"
  )}&format=json&limit=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.length) throw new Error("Location not found");

  return {
    lat: parseFloat(data[0].lat),
    lon: parseFloat(data[0].lon),
    name: data[0].display_name,
  };
}

async function getDistance(from, to) {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.lon},${from.lat};${to.lon},${to.lat}?overview=false`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.code !== "Ok") throw new Error("Route not found");

  return {
    km: parseFloat((data.routes[0].distance / 1000).toFixed(1)),
    mins: Math.round(data.routes[0].duration / 60),
  };
}

function Hero() {
  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    vehicle: "Sedan (Dzire/Etios)",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentBg, setCurrentBg] = useState(0);

  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);
  const [showPickupList, setShowPickupList] = useState(false);
  const [showDropList, setShowDropList] = useState(false);

  const pickupBoxRef = useRef(null);
  const dropBoxRef = useRef(null);

  const setField = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((old) => (old + 1) % HERO_BACKGROUNDS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function closeDropdown(e) {
      if (pickupBoxRef.current && !pickupBoxRef.current.contains(e.target)) {
        setShowPickupList(false);
      }

      if (dropBoxRef.current && !dropBoxRef.current.contains(e.target)) {
        setShowDropList(false);
      }
    }

    document.addEventListener("mousedown", closeDropdown);
    return () => document.removeEventListener("mousedown", closeDropdown);
  }, []);

  const handlePickupChange = (value) => {
    setField("pickup", value);
    setPickupSuggestions(searchLocations(value));
    setShowPickupList(true);
  };

  const handleDropChange = (value) => {
    setField("drop", value);
    setDropSuggestions(searchLocations(value));
    setShowDropList(true);
  };

  const calculate = async () => {
    if (!form.pickup.trim() || !form.drop.trim()) {
      setError("Please enter both pickup and drop locations.");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const [fromCoords, toCoords] = await Promise.all([
        getCoords(form.pickup),
        getCoords(form.drop),
      ]);

      const { km, mins } = await getDistance(fromCoords, toCoords);
      const vInfo = VEHICLE_RATES[form.vehicle];

      const fare = Math.max(vInfo.base, Math.round(km * vInfo.rate));
      const hrs = Math.floor(mins / 60);
      const remMins = mins % 60;
      const duration = hrs > 0 ? `${hrs}h ${remMins}m` : `${remMins} mins`;

      setResult({
        km,
        fare,
        duration,
        vehicle: form.vehicle,
        from: fromCoords.name.split(",").slice(0, 2).join(","),
        to: toCoords.name.split(",").slice(0, 2).join(","),
        ratePerKm: vInfo.rate,
      });
    } catch {
      setError("Could not calculate route. Please check location names.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .hero {
          width: 100%;
          min-height: 620px;
          padding: 130px 10% 80px;
          background:
            linear-gradient(90deg, rgba(4,25,18,.86), rgba(4,120,87,.58), rgba(0,0,0,.28)),
            var(--hero-bg) center/cover no-repeat;
          background-size: cover;
          background-position: center;
          transition: background-image .8s ease-in-out;
          color: white;
          font-family: Arial, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .hero::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(34,197,94,.18), transparent 28%),
            radial-gradient(circle at 75% 45%, rgba(255,255,255,.13), transparent 24%);
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 60px;
          align-items: center;
        }

        .eyebrow {
          display: inline-block;
          padding: 9px 16px;
          border-radius: 30px;
          background: rgba(255,255,255,.15);
          border: 1px solid rgba(255,255,255,.35);
          font-weight: 800;
          margin-bottom: 20px;
        }

        .hero-text h1 {
          font-size: clamp(34px, 5vw, 58px);
          line-height: 1.08;
          margin-bottom: 22px;
          font-weight: 950;
        }

        .hero-title {
          display: inline-block;
          letter-spacing: -1px;
          text-shadow: 0 8px 22px rgba(0,0,0,.45);
          transition: transform .35s ease, text-shadow .35s ease, color .35s ease;
          cursor: default;
        }

        .hero-title span {
          display: inline-block;
          background: linear-gradient(90deg, #ffffff, #d1fae5, #ffffff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          transition: transform .35s ease;
        }

        .hero-title:hover {
          transform: translateY(-5px) scale(1.02);
          text-shadow: 0 12px 30px rgba(34,197,94,.45);
        }

        .hero-title:hover span {
          transform: skewX(-3deg);
        }

        .hero-text p {
          font-size: 17px;
          line-height: 1.8;
          max-width: 680px;
          margin-bottom: 28px;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-btn {
          position: relative;
          overflow: hidden;
          padding: 16px 32px;
          border-radius: 999px;
          text-decoration: none;
          font-weight: 900;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          letter-spacing: .2px;
          transform: translateY(0) scale(1);
          transition: transform .28s ease, box-shadow .28s ease, background .28s ease, color .28s ease;
          isolation: isolate;
        }

        .hero-btn svg {
          transition: transform .28s ease;
        }

        .hero-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          left: -120%;
          width: 70%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
          transform: skewX(-22deg);
          transition: left .55s ease;
          z-index: -1;
        }

        .hero-btn:hover::before {
          left: 140%;
        }

        .hero-btn:hover {
          transform: translateY(-6px) scale(1.04);
        }

        .hero-btn:hover svg {
          transform: rotate(-8deg) scale(1.18);
        }

        .hero-btn.green {
          background: linear-gradient(135deg, #22c55e, #059669, #047857);
          color: white;
          box-shadow: 0 12px 30px rgba(34,197,94,.35);
        }

        .hero-btn.green:hover {
          box-shadow: 0 18px 40px rgba(34,197,94,.55);
          background: linear-gradient(135deg, #34d399, #10b981, #065f46);
        }

        .hero-btn.white {
          background: rgba(255,255,255,.96);
          color: #065f46;
          box-shadow: 0 12px 30px rgba(255,255,255,.18);
        }

        .hero-btn.white:hover {
          background: #ecfdf5;
          color: #047857;
          box-shadow: 0 18px 40px rgba(255,255,255,.35);
        }

        .hero-btn:active {
          transform: translateY(-2px) scale(.98);
        }

        .hero-bg-dots {
          display: flex;
          gap: 8px;
          margin-top: 28px;
        }

        .hero-bg-dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.75);
          background: rgba(255,255,255,.35);
          cursor: pointer;
          transition: transform .25s ease, background .25s ease, width .25s ease;
        }

        .hero-bg-dot.active {
          width: 30px;
          border-radius: 999px;
          background: #22c55e;
          transform: scale(1.05);
        }

        .booking-card-hero {
          background: rgba(255,255,255,.96);
          color: #111827;
          padding: 28px;
          border-radius: 28px;
          box-shadow: 0 25px 60px rgba(0,0,0,.25);
          max-width: 410px;
          margin-left: auto;
        }

        .field-box {
          position: relative;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #dbe5df;
          border-radius: 14px;
          padding: 0 16px;
        }

        .field-box svg {
          flex-shrink: 0;
          font-size: 15px;
        }

        .hero-input {
          flex: 1;
          min-width: 0;
          padding: 14px 0;
          border: none;
          outline: none;
          font-size: 14px;
          line-height: 1.2;
          background: transparent;
          box-sizing: border-box;
        }

        .suggestions {
          position: absolute;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #dbe5df;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,.12);
          z-index: 50;
          overflow: hidden;
        }

        .suggestions div {
          padding: 10px 14px;
          font-size: 13px;
          cursor: pointer;
          color: #111827;
          border-bottom: 1px solid #f1f5f9;
        }

        .suggestions div:hover {
          background: #f0fdf4;
        }

        .hero-extra-image img {
          width: 100%;
          display: block;
          object-fit: cover;
        }

        .home-benefits {
          background: #ffffff;
          padding: 36px 7%;
        }

        .benefits-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .benefit-card {
          background: white;
          padding: 18px;
          display: flex;
          align-items: center;
          gap: 18px;
          border-radius: 8px;
          box-shadow: 0 6px 22px rgba(0,0,0,.16);
        }

        .benefit-card img {
          width: 92px;
          height: 92px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .benefit-card h3 {
          font-family: Georgia, serif;
          color: green;
          font-size: 24px;
          margin: 0 0 8px;
        }

        .benefit-card p {
          color: black;
          font-size: 15px;
          line-height: 1.5;
          margin: 0;
        }

        /* ---- Light Quick Booking result card ---- */
        .result-card-light {
          margin-top: 15px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 18px;
          padding: 18px;
          color: #111827;
          box-shadow: 0 10px 30px rgba(16,163,74,.12);
        }

        .result-route-light {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .result-route-light .route-point {
          flex: 1 1 0;
          min-width: 0;
          font-size: 13px;
          font-weight: 700;
          color: #111827;
          line-height: 1.35;
          overflow-wrap: break-word;
          word-break: break-word;
          white-space: normal;
        }

        .result-route-light .route-arrow-wrap {
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: linear-gradient(135deg, #22c55e, #047857);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 13px;
        }

        .result-stats-row-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 8px;
          margin-bottom: 14px;
        }

        .result-stat-box-light {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 12px 6px;
          text-align: center;
          transition: transform .15s ease;
        }

        .result-stat-box-light .icon {
          color: #16a34a;
          margin-bottom: 5px;
          font-size: 15px;
        }

        .result-stat-box-light .value {
          font-size: 15px;
          font-weight: 800;
          color: #111827;
        }

        .result-stat-box-light .label {
          font-size: 10px;
          color: #6b7280;
          margin-top: 2px;
          letter-spacing: .3px;
        }

        .result-fare-box-light {
          background: linear-gradient(135deg, #16a34a, #047857);
          border-radius: 14px;
          padding: 16px 18px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          color: #ffffff;
          box-shadow: 0 8px 20px rgba(4,120,87,.35);
        }

        .result-fare-box-light .fare-label {
          font-size: 12px;
          opacity: .9;
          margin-bottom: 2px;
        }

        .result-fare-box-light .fare-value {
          font-size: 28px;
          font-weight: 900;
        }

        .result-fare-box-light .fare-sub {
          font-size: 11px;
          opacity: .85;
          margin-top: 2px;
        }

        .result-fare-box-light .fare-includes {
          text-align: right;
          font-size: 11px;
          line-height: 1.5;
        }

        .result-fare-box-light .fare-includes strong {
          display: block;
          font-size: 12px;
        }

        .result-min-note {
          font-size: 11px;
          color: #6b7280;
          text-align: center;
        }

        @media (max-width: 900px) {
          .hero {
            padding: 90px 22px 55px;
          }

          .hero-content {
            grid-template-columns: 1fr;
          }

          .hero-text h1 {
            font-size: clamp(26px, 7vw, 34px);
          }

          .booking-card-hero {
            max-width: 100%;
            margin: 0;
          }

          .benefits-grid {
            grid-template-columns: 1fr;
          }

          .benefit-card img {
            width: 75px;
            height: 75px;
          }
        }
      `}</style>

      <section className="hero" id="home" style={{ "--hero-bg": `url(${HERO_BACKGROUNDS[currentBg]})` }}>
        <div className="hero-content">
          <div className="hero-text">
            <span className="eyebrow">Premium Taxi Service in Kanyakumari</span>

            <h1 className="hero-title">
              <span>Travel Comfortably with</span>
              <br />
              <span>Ever Green Cabs</span>
            </h1>

            <p>
              Book clean, sanitized and well-maintained cars for local trips,
              airport transfers, family tours and outstation travel.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="hero-btn green">
                <FaCarSide /> Book Your Cab
              </a>

              <a href="tel:+919442857056" className="hero-btn white">
                <FaPhoneAlt /> Call Now
              </a>
            </div>

          </div>

          <div className="booking-card-hero">
            <h3 style={{ fontSize: "22px", marginBottom: "18px", color: "#064e3b" }}>
              🚖 Quick Booking
            </h3>

            <div className="field-box" ref={pickupBoxRef}>
              <FaMapMarkerAlt style={{ color: "#16a34a" }} />
              <input
                className="hero-input"
                placeholder="Pickup Location (e.g. Nagercoil)"
                value={form.pickup}
                onChange={(e) => handlePickupChange(e.target.value)}
                onFocus={() => setShowPickupList(true)}
              />

              {showPickupList && pickupSuggestions.length > 0 && (
                <div className="suggestions">
                  {pickupSuggestions.map((place) => (
                    <div
                      key={place.id}
                      onMouseDown={() => {
                        setField("pickup", place.label);
                        setShowPickupList(false);
                      }}
                    >
                      📍 {place.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="field-box" ref={dropBoxRef}>
              <FaMapMarkerAlt style={{ color: "#dc2626" }} />
              <input
                className="hero-input"
                placeholder="Drop Location (e.g. Trivandrum)"
                value={form.drop}
                onChange={(e) => handleDropChange(e.target.value)}
                onFocus={() => setShowDropList(true)}
              />

              {showDropList && dropSuggestions.length > 0 && (
                <div className="suggestions">
                  {dropSuggestions.map((place) => (
                    <div
                      key={place.id}
                      onMouseDown={() => {
                        setField("drop", place.label);
                        setShowDropList(false);
                      }}
                    >
                      📍 {place.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <input
              type="date"
              value={form.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setField("date", e.target.value)}
              style={{
                width: "100%",
                padding: "13px 16px",
                marginBottom: "12px",
                border: "1px solid #dbe5df",
                borderRadius: "14px",
                background: "#f8fafc",
              }}
            />

            <select
              value={form.vehicle}
              onChange={(e) => setField("vehicle", e.target.value)}
              style={{
                width: "100%",
                padding: "13px 16px",
                marginBottom: "14px",
                border: "1px solid #dbe5df",
                borderRadius: "14px",
                background: "#f8fafc",
              }}
            >
              {Object.entries(VEHICLE_RATES).map(([name, info]) => (
                <option key={name} value={name}>
                  {info.icon} {name} — ₹{info.rate}/km
                </option>
              ))}
            </select>

            {error && (
              <div style={{ background: "#fee2e2", color: "#991b1b", padding: "10px", borderRadius: "10px", fontSize: "13px", marginBottom: "12px" }}>
                ⚠️ {error}
              </div>
            )}

            <button
              onClick={calculate}
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "999px",
                background: loading
                  ? "#86efac"
                  : "linear-gradient(135deg, #16a34a, #047857)",
                color: "#fff",
                fontWeight: "800",
                fontSize: "15px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {loading ? "⏳ Calculating Route..." : "🗺️ Get Best Price"}
            </button>

            {result && (
              <div className="result-card-light">
                <div className="result-route-light">
                  <div className="route-point">{result.from}</div>
                  <div className="route-arrow-wrap"><FaRoute /></div>
                  <div className="route-point" style={{ textAlign: "right" }}>{result.to}</div>
                </div>

                <div className="result-stats-row-3">
                  <div className="result-stat-box-light">
                    <div className="icon"><FaMapMarkerAlt /></div>
                    <div className="value">{result.km} km</div>
                    <div className="label">Distance</div>
                  </div>
                  <div className="result-stat-box-light">
                    <div className="icon"><FaClock /></div>
                    <div className="value">{result.duration}</div>
                    <div className="label">Duration</div>
                  </div>
                  <div className="result-stat-box-light">
                    <div className="icon">₹</div>
                    <div className="value">{result.ratePerKm}</div>
                    <div className="label">Rate/km</div>
                  </div>
                </div>

                <div className="result-fare-box-light">
                  <div>
                    <div className="fare-label">Estimated Fare</div>
                    <div className="fare-value">₹{result.fare.toLocaleString()}</div>
                    <div className="fare-sub">{result.vehicle}</div>
                  </div>
                  <div className="fare-includes">
                    <strong>Includes Driver + Fuel</strong>
                    Toll extra
                  </div>
                </div>

                <div className="result-min-note">
                  * Min. fare ₹{result.ratePerKm} applies. Toll &amp; parking extra.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="hero-extra-image">
        <img src={hero2} alt="Best Cab Services in Nagercoil" />
      </section>

      <section className="home-benefits">
        <div className="benefits-grid">
          <div className="benefit-card">
            <img src={cancellationImg} alt="Free Cancellation" />
            <div>
              <h3>Free Cancellation</h3>
              <p>Cancel 6 hours prior to departure time.</p>
            </div>
          </div>

          <div className="benefit-card">
            <img src={payDriverImg} alt="Pay to driver" />
            <div>
              <h3>Pay to driver</h3>
              <p>Pay 20% now & rest to driver or pay full amount online.</p>
            </div>
          </div>

          <div className="benefit-card">
            <img src={pricesImg} alt="No hidden prices" />
            <div>
              <h3>No hidden prices</h3>
              <p>Inclusive of GST, state taxes and tolls</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-extra-image">
        <img src={hero1} alt="Kanyakumari Tour Packages" />
      </section>
    </>
  );
}

export default Hero;