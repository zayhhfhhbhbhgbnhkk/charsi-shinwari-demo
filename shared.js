// Charsi Shinwari demo — shared Firebase + seed data
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, onSnapshot, addDoc, setDoc, updateDoc, deleteDoc, getDocs, query, orderBy, serverTimestamp, runTransaction }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDC-U9LQ_VBYa1FHuA2G2ewzjBNvJt236w",
  authDomain: "social-store-4a3e6.firebaseapp.com",
  databaseURL: "https://social-store-4a3e6-default-rtdb.firebaseio.com",
  projectId: "social-store-4a3e6",
  storageBucket: "social-store-4a3e6.firebasestorage.app",
  messagingSenderId: "272765709808",
  appId: "1:272765709808:web:43f530bb4011f247648135"
};
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { collection, doc, onSnapshot, addDoc, setDoc, updateDoc, deleteDoc, getDocs, query, orderBy, serverTimestamp, runTransaction };

export const DEFAULT_SETTINGS = {
  bannerText: "Original Shinwari Taste",
  bannerImg: "banner.webp",
  orderWhatsApp: "923004960341",
  callNumber: "03004960341",
  deliveryNumber: "03144901007",
  facebook: "https://facebook.com/charsishinwari",
  instagram: "https://instagram.com/charsishinwaritikka",
  tiktok: "",
  hours: "11 AM – 1:30 AM",
  deliveryCharges: 150,
  rating: "4.1",
  reviews: "1,993",
  adminPin: "1234",
  address: "Stadium Road Food Street, Satellite Town, Sargodha",
  mapQuery: "Charsi Shinwari Tikka BBQ Stadium Road Food Street Sargodha",
  mapLink: "https://www.google.com/maps/search/Charsi+Shinwari+Tikka+BBQ+Sargodha"
};

export const DEFAULT_CATEGORIES = [
  {name:"Karahi",img:"",sort:1},{name:"Special",img:"",sort:2},{name:"BBQ",img:"",sort:3},
  {name:"Rice",img:"",sort:4},{name:"Salad",img:"",sort:5},{name:"Tandoor",img:"",sort:6},
  {name:"Drinks",img:"",sort:7}
];

export const SEED_MENU = [
  ["Special Charsi Mutton Tikka","Karahi",4400,2400,"Bakra / Dumba, desi ghee"],
  ["Dumba Bakra Raan Roast","Special",4500,null,"Per kg, slow roasted"],
  ["Special Mutton Afghani Karahi","Karahi",4500,null,"Afghani style"],
  ["Special Charsi Shinwari Karahi","Karahi",4400,2400,"Dumba / Bakra"],
  ["Mutton Sulaimani Karahi","Karahi",4400,2400,"Dumba / Bakra"],
  ["Mutton Mardani Karahi","Karahi",4400,2400,"Dumba / Bakra"],
  ["Mutton Dum Pukht Namkeen","Special",4500,2400,"Namkeen wala"],
  ["Mutton Afghani Rosh","Special",4500,null,"1.5 ghanta lagta hai"],
  ["Chicken Shinwari Karahi","Karahi",1900,1000,"Shinwari style"],
  ["Special Desi Murgh Karahi","Karahi",4000,2100,"Desi murgh"],
  ["Mutton Lahori Karahi","Karahi",4400,2400,"Lahori masala"],
  ["Chicken Lahori Karahi","Karahi",1900,1000,"Lahori masala"],
  ["Chicken White Karahi","Karahi",2000,1100,"Creamy white"],
  ["Chicken White Handi","Karahi",2000,1100,"Creamy handi"],
  ["Chicken Lahori Handi","Karahi",2000,1100,"Lahori handi"],
  ["Chicken Achari Handi Boneless","Karahi",2000,1100,"Achari, boneless"],
  ["Chicken Ginger","Karahi",1400,null,"Adrak wala"],
  ["Salam Bakra / Dumba Sajji","Special",4400,null,"Per kg"],
  ["Chicken Peshawari Rosh","Special",2000,null,"Peshawari style"],
  ["Chicken Steam Roast","Special",1800,null,"Steam roast"],
  ["Chapli Kebab","BBQ",210,null,"Per piece"],
  ["Kabuli Pulao","Rice",1200,700,"Afghani pulao"],
  ["Chicken Biryani","Rice",1000,500,"Masala biryani"],
  ["Half BBQ Platter","BBQ",3200,null,"Family half platter"],
  ["Full BBQ Platter","BBQ",5500,null,"Family full platter"],
  ["Special Chicken Sajji","BBQ",2100,1100,"Full / Half / Quarter 700"],
  ["Chicken Malai Boti (6 pcs)","BBQ",2000,null,"Malai boti"],
  ["Chicken Boti Tikka (6 pcs)","BBQ",1800,null,"Tikka boti"],
  ["Chicken Leg Piece","BBQ",480,null,"Tandoori leg"],
  ["Chicken Chest Piece","BBQ",500,null,"Tandoori chest"],
  ["Chicken Kebab (6 pcs)","BBQ",1200,null,"Seekh kebab"],
  ["Beef Kebab (6 pcs)","BBQ",1200,null,"Seekh kebab"],
  ["Rahu Fish","BBQ",2000,null,"Fried rahu"],
  ["Grill Fish","BBQ",3000,null,"Grilled fish"],
  ["Russian Salad","Salad",1000,600,"Full / Half"],
  ["Green Fresh Salad","Salad",140,null,"Fresh salad"],
  ["Raita","Salad",140,null,"Podina raita"],
  ["Tandoori Roti","Tandoor",70,null,""],
  ["Sada Roti Naan","Tandoor",90,null,""],
  ["Tandoori Paratha","Tandoor",100,null,""],
  ["Garlic Naan","Tandoor",100,null,""],
  ["Kulcha Naan","Tandoor",90,null,""],
  ["Roghni Naan","Tandoor",90,null,""],
  ["Mineral Water","Drinks",120,null,""],
  ["Cold Drink Glass","Drinks",80,null,""],
  ["Fresh Lime","Drinks",110,null,""],
  ["Tin Pack Drink","Drinks",130,null,""],
  ["Peshawari Qehwa Cup","Drinks",80,null,""],
  ["Tandoori Chai","Drinks",200,null,"Matka chai"]
].map((m,i)=>({name:m[0],cat:m[1],full:m[2],half:m[3],desc:m[4],active:true,sort:i+1,img:""}));

export async function seedIfEmpty(){
  const snap = await getDocs(collection(db,"charsi_menu"));
  if(snap.empty){
    for(const item of SEED_MENU) await addDoc(collection(db,"charsi_menu"),item);
  }
  const s = await getDocs(collection(db,"charsi_settings"));
  if(s.empty) await setDoc(doc(db,"charsi_settings","main"),DEFAULT_SETTINGS);
}
export const rs = n => "Rs " + Number(n||0).toLocaleString("en-PK");
