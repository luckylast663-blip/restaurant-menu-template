const defaults={name:"Royal Restaurant",phone:"919876543210",items:[
{name:"Paneer Tikka",category:"Starters",price:220,emoji:"🥘",desc:"मसालों में मैरीनेट किया पनीर"},
{name:"Veg Spring Roll",category:"Starters",price:140,emoji:"🥟",desc:"क्रिस्पी और स्वादिष्ट"},
{name:"Shahi Paneer",category:"Main Course",price:260,emoji:"🍛",desc:"क्रीमी टमाटर ग्रेवी"},
{name:"Dal Makhani",category:"Main Course",price:210,emoji:"🍲",desc:"धीमी आँच पर बनी दाल"},
{name:"Butter Naan",category:"Breads",price:45,emoji:"🫓",desc:"तंदूर से ताज़ा"},
{name:"Gulab Jamun",category:"Desserts",price:90,emoji:"🍮",desc:"दो पीस"}
]};
let data;try{data=JSON.parse(localStorage.getItem("restaurantData"))||defaults}catch{data=defaults}
const cats=["All",...new Set(data.items.map(x=>x.category))];let selected="All";
document.getElementById("restaurantName").textContent=data.name;document.getElementById("footerName").textContent=data.name;document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("whatsapp").href=`https://wa.me/${data.phone}?text=${encodeURIComponent("नमस्ते, मुझे आपके मेन्यू से ऑर्डर करना है।")}`;
const catBox=document.getElementById("categories"),box=document.getElementById("menu");
function render(){catBox.innerHTML="";cats.forEach(c=>{let b=document.createElement("button");b.textContent=c;b.className=c===selected?"active":"";b.onclick=()=>{selected=c;render()};catBox.append(b)});box.innerHTML="";data.items.filter(x=>selected==="All"||x.category===selected).forEach(x=>{let el=document.createElement("article");el.className="item";el.innerHTML=`<div class="foodpic">${x.emoji||"🍽️"}</div><div class="itembody"><h3>${x.name}</h3><p>${x.desc||""}</p><span class="price">₹${x.price}</span></div>`;box.append(el)})}render();