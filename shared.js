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
  {name:"Karahi",img:"img/mutton-karahi.jpg",sort:1},{name:"Special",img:"img/goat-sajji.jpg",sort:2},{name:"BBQ",img:"img/bbq-platter.jpg",sort:3},
  {name:"Rice",img:"img/kabuli-pulao.jpg",sort:4},{name:"Salad",img:"img/russian-salad.jpg",sort:5},{name:"Tandoor",img:"img/garlic-naan.jpg",sort:6},
  {name:"Drinks",img:"img/chai.jpg",sort:7}
];

export const SEED_MENU = [
  ["Special Charsi Mutton Tikka","Karahi",4400,2400,"Goat / lamb, cooked in desi ghee","img/mutton-tikka.jpg"],
  ["Dumba Bakra Raan Roast","Special",4500,null,"Per kg, slow roasted","img/raan.jpg"],
  ["Special Mutton Afghani Karahi","Karahi",4500,null,"Afghani style","img/afghani-karahi.jpg"],
  ["Special Charsi Shinwari Karahi","Karahi",4400,2400,"Lamb / goat","img/mutton-karahi.jpg"],
  ["Mutton Sulaimani Karahi","Karahi",4400,2400,"Lamb / goat","img/lahori-karahi.jpg"],
  ["Mutton Mardani Karahi","Karahi",4400,2400,"Lamb / goat","img/mutton-karahi.jpg"],
  ["Mutton Dum Pukht Namkeen","Special",4500,2400,"Salted, traditional style","img/dum-pukht.jpg"],
  ["Mutton Afghani Rosh","Special",4500,null,"Takes about 1.5 hours","img/rosh.jpg"],
  ["Chicken Shinwari Karahi","Karahi",1900,1000,"Shinwari style","img/chicken-karahi.jpg"],
  ["Special Desi Murgh Karahi","Karahi",4000,2100,"Free-range chicken","img/desi-karahi.jpg"],
  ["Mutton Lahori Karahi","Karahi",4400,2400,"Lahori spices","img/lahori-karahi.jpg"],
  ["Chicken Lahori Karahi","Karahi",1900,1000,"Lahori spices","img/chicken-karahi.jpg"],
  ["Chicken White Karahi","Karahi",2000,1100,"Creamy white gravy","img/white-karahi.jpg"],
  ["Chicken White Handi","Karahi",2000,1100,"Creamy handi","img/handi.jpg"],
  ["Chicken Lahori Handi","Karahi",2000,1100,"Lahori handi","img/handi.jpg"],
  ["Chicken Achari Handi Boneless","Karahi",2000,1100,"Pickle spices, boneless","img/handi.jpg"],
  ["Chicken Ginger","Karahi",1400,null,"With fresh ginger","img/chicken-ginger.jpg"],
  ["Salam Bakra / Dumba Sajji","Special",4400,null,"Per kg","img/goat-sajji.jpg"],
  ["Chicken Peshawari Rosh","Special",2000,null,"Peshawari style","img/rosh.jpg"],
  ["Chicken Steam Roast","Special",1800,null,"Steam roast","img/steam-roast.jpg"],
  ["Chapli Kebab","BBQ",210,null,"Per piece","img/chapli.jpg"],
  ["Kabuli Pulao","Rice",1200,700,"Afghani pulao","img/kabuli-pulao.jpg"],
  ["Chicken Biryani","Rice",1000,500,"Masala biryani","img/biryani.jpg"],
  ["Half BBQ Platter","BBQ",3200,null,"Family half platter","img/bbq-platter.jpg"],
  ["Full BBQ Platter","BBQ",5500,null,"Family full platter","img/bbq-platter.jpg"],
  ["Special Chicken Sajji","BBQ",2100,1100,"Full / Half / Quarter Rs 700","img/sajji.jpg"],
  ["Chicken Malai Boti (6 pcs)","BBQ",2000,null,"Creamy malai boti","img/malai-boti.jpg"],
  ["Chicken Boti Tikka (6 pcs)","BBQ",1800,null,"Tikka boti","img/seekh-kebab.jpg"],
  ["Chicken Leg Piece","BBQ",480,null,"Charcoal grilled leg","img/leg-piece.jpg"],
  ["Chicken Chest Piece","BBQ",500,null,"Charcoal grilled chest","img/chest-piece.jpg"],
  ["Chicken Kebab (6 pcs)","BBQ",1200,null,"Seekh kebab","img/seekh-kebab.jpg"],
  ["Beef Kebab (6 pcs)","BBQ",1200,null,"Seekh kebab","img/beef-kebab.jpg"],
  ["Rahu Fish","BBQ",2000,null,"Fried rahu fish","img/rahu-fish.jpg"],
  ["Grill Fish","BBQ",3000,null,"Grilled fish","img/grill-fish.jpg"],
  ["Russian Salad","Salad",1000,600,"Full / Half","img/russian-salad.jpg"],
  ["Green Fresh Salad","Salad",140,null,"Fresh salad","img/green-salad.jpg"],
  ["Raita","Salad",140,null,"Mint raita","img/raita.jpg"],
  ["Tandoori Roti","Tandoor",70,null,"","img/roti.jpg"],
  ["Sada Roti Naan","Tandoor",90,null,"","img/roti.jpg"],
  ["Tandoori Paratha","Tandoor",100,null,"","img/garlic-naan.jpg"],
  ["Garlic Naan","Tandoor",100,null,"","img/garlic-naan.jpg"],
  ["Kulcha Naan","Tandoor",90,null,"","img/roti.jpg"],
  ["Roghni Naan","Tandoor",90,null,"","img/garlic-naan.jpg"],
  ["Mineral Water","Drinks",120,null,"","img/water.jpg"],
  ["Cold Drink Glass","Drinks",80,null,"","img/cold-drink.jpg"],
  ["Fresh Lime","Drinks",110,null,"","img/fresh-lime.jpg"],
  ["Tin Pack Drink","Drinks",130,null,"","img/cold-drink.jpg"],
  ["Peshawari Qehwa Cup","Drinks",80,null,"","img/qehwa.jpg"],
  ["Tandoori Chai","Drinks",200,null,"Clay pot tea","img/chai.jpg"]
].map((m,i)=>({name:m[0],cat:m[1],full:m[2],half:m[3],desc:m[4],active:true,sort:i+1,img:m[5]||""}));

export async function seedIfEmpty(){
  const snap = await getDocs(collection(db,"charsi_menu"));
  if(snap.empty){
    for(const item of SEED_MENU) await addDoc(collection(db,"charsi_menu"),item);
  }
  const s = await getDocs(collection(db,"charsi_settings"));
  if(s.empty) await setDoc(doc(db,"charsi_settings","main"),DEFAULT_SETTINGS);
}
export const rs = n => "Rs " + Number(n||0).toLocaleString("en-PK");
