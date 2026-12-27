// NCERT catalogue demo for Classes 9–12.
const books = [
  // Class 9 — current 2026–27 syllabus titles; check the official portal for the latest subject-wise releases.
  {id:901,classNo:9,title:"Ganita Manjari — Part I",subject:"Mathematics",author:"NCERT",cover:"#376b8b",label:"CLASS IX · MATHEMATICS",image:"class9-maths-part1.webp"},
  {id:906,classNo:9,title:"Ganita Manjari — Part II",subject:"Mathematics",author:"NCERT",cover:"#376b8b",label:"CLASS IX · MATHEMATICS",image:"class9-maths-part2.webp"},
  {id:902,classNo:9,title:"Exploration",subject:"Science",author:"NCERT",cover:"#56745c",label:"CLASS IX · SCIENCE",image:"class9-science.webp"},
  {id:903,classNo:9,title:"Kaveri",subject:"English",author:"NCERT",cover:"#b76b4b",label:"CLASS IX · ENGLISH",image:"class9-english-kaveri.webp"},
  {id:904,classNo:9,title:"Ganga",subject:"Hindi",author:"NCERT",cover:"#94704d",label:"CLASS IX · HINDI",image:"class9-hindi-ganga.webp"},
  {id:905,classNo:9,title:"Understanding Society: India and Beyond — Part I",subject:"Social Science",author:"NCERT",cover:"#7a648b",label:"CLASS IX · SOCIAL SCIENCE",image:"class9-social-science-part1.webp"},
  {id:907,classNo:9,title:"Understanding Society: India and Beyond — Part II",subject:"Social Science",author:"NCERT",cover:"#7a648b",label:"CLASS IX · SOCIAL SCIENCE",image:"class9-social-science-part2.webp"},
  {id:908,classNo:9,title:"Sharda",subject:"Sanskrit",author:"NCERT",cover:"#94704d",label:"CLASS IX · SANSKRIT",image:"class9-sanskrit-sharda.webp"},
  // Class 10 — common NCERT titles; language and edition options may vary.
  {id:1001,classNo:10,title:"Mathematics",subject:"Mathematics",author:"NCERT",cover:"#376b8b",label:"CLASS X · MATHEMATICS",image:"class10-mathematics.webp"},
  {id:1002,classNo:10,title:"Science",subject:"Science",author:"NCERT",cover:"#56745c",label:"CLASS X · SCIENCE",image:"class10-science.webp"},
  {id:1003,classNo:10,title:"First Flight",subject:"English",author:"NCERT",cover:"#b76b4b",label:"CLASS X · ENGLISH",image:"class10-first-flight.webp"},
  {id:1004,classNo:10,title:"Footprints Without Feet",subject:"English Supplementary",author:"NCERT",cover:"#806b8c",label:"CLASS X · SUPPLEMENTARY",image:"class10-footprints-without-feet.webp"},
  {id:1005,classNo:10,title:"Kshitij",subject:"Hindi",author:"NCERT",cover:"#94704d",label:"CLASS X · HINDI",image:"class10-kshitij.webp"},
  {id:1006,classNo:10,title:"Kritika",subject:"Hindi Supplementary",author:"NCERT",cover:"#9b625d",label:"CLASS X · SUPPLEMENTARY",image:"class10-kritika.webp"},
  {id:1007,classNo:10,title:"India and the Contemporary World II",subject:"History",author:"NCERT",cover:"#68765e",label:"CLASS X · HISTORY",image:"class10-india-contemporary-world-2.webp"},
  {id:1008,classNo:10,title:"Contemporary India II",subject:"Geography",author:"NCERT",cover:"#4f8190",label:"CLASS X · GEOGRAPHY",image:"class10-contemporary-india-2.webp"},
  {id:1009,classNo:10,title:"Understanding Economic Development",subject:"Economics",author:"NCERT",cover:"#9a784d",label:"CLASS X · ECONOMICS",image:"class10-understanding-economic-development.webp"},
  {id:1010,classNo:10,title:"Democratic Politics II",subject:"Political Science",author:"NCERT",cover:"#74678c",label:"CLASS X · POLITICAL SCIENCE",image:"class10-democratic-politics-2.webp"},
  {id:1011,classNo:10,title:"Shemushi",subject:"Sanskrit",author:"NCERT",cover:"#b58a35",label:"CLASS X · SANSKRIT",image:"class10-shemushi-sanskrit.webp"},
  // Class 11 — common subject and stream titles.
  {id:1101,classNo:11,title:"Mathematics",subject:"Mathematics",author:"NCERT",cover:"#376b8b",label:"CLASS XI · MATHEMATICS"},
  {id:1102,classNo:11,title:"Physics Part I",subject:"Physics",author:"NCERT",cover:"#536b83",label:"CLASS XI · PHYSICS"},
  {id:1103,classNo:11,title:"Physics Part II",subject:"Physics",author:"NCERT",cover:"#405b73",label:"CLASS XI · PHYSICS"},
  {id:1104,classNo:11,title:"Chemistry Part I",subject:"Chemistry",author:"NCERT",cover:"#9a674d",label:"CLASS XI · CHEMISTRY"},
  {id:1105,classNo:11,title:"Chemistry Part II",subject:"Chemistry",author:"NCERT",cover:"#a64f45",label:"CLASS XI · CHEMISTRY"},
  {id:1106,classNo:11,title:"Biology",subject:"Biology",author:"NCERT",cover:"#56745c",label:"CLASS XI · BIOLOGY"},
  {id:1107,classNo:11,title:"Hornbill",subject:"English Core",author:"NCERT",cover:"#b76b4b",label:"CLASS XI · ENGLISH"},
  {id:1108,classNo:11,title:"Snapshots",subject:"English Supplementary",author:"NCERT",cover:"#806b8c",label:"CLASS XI · ENGLISH"},
  {id:1109,classNo:11,title:"Themes in World History",subject:"History",author:"NCERT",cover:"#8b7554",label:"CLASS XI · HISTORY"},
  {id:1110,classNo:11,title:"Fundamentals of Physical Geography",subject:"Geography",author:"NCERT",cover:"#4f8190",label:"CLASS XI · GEOGRAPHY"},
  {id:1111,classNo:11,title:"Indian Economic Development",subject:"Economics",author:"NCERT",cover:"#9a784d",label:"CLASS XI · ECONOMICS"},
  {id:1112,classNo:11,title:"Indian Constitution at Work",subject:"Political Science",author:"NCERT",cover:"#74678c",label:"CLASS XI · POLITICAL SCIENCE"},
  {id:1113,classNo:11,title:"Business Studies",subject:"Business Studies",author:"NCERT",cover:"#68765e",label:"CLASS XI · COMMERCE"},
  {id:1114,classNo:11,title:"Accountancy Part I",subject:"Accountancy",author:"NCERT",cover:"#9b625d",label:"CLASS XI · COMMERCE"},
  {id:1115,classNo:11,title:"Psychology",subject:"Psychology",author:"NCERT",cover:"#94704d",label:"CLASS XI · ELECTIVE"},
  // Class 12 — common subject and stream titles.
  {id:1201,classNo:12,title:"Mathematics Part I",subject:"Mathematics",author:"NCERT",cover:"#c59b54",label:"CLASS XII · MATHEMATICS"},
  {id:1202,classNo:12,title:"Mathematics Part II",subject:"Mathematics",author:"NCERT",cover:"#b77f91",label:"CLASS XII · MATHEMATICS"},
  {id:1203,classNo:12,title:"Physics Part I",subject:"Physics",author:"NCERT",cover:"#a36d3f",label:"CLASS XII · PHYSICS"},
  {id:1204,classNo:12,title:"Physics Part II",subject:"Physics",author:"NCERT",cover:"#8e633d",label:"CLASS XII · PHYSICS"},
  {id:1205,classNo:12,title:"Chemistry Part I",subject:"Chemistry",author:"NCERT",cover:"#9a674d",label:"CLASS XII · CHEMISTRY"},
  {id:1206,classNo:12,title:"Chemistry Part II",subject:"Chemistry",author:"NCERT",cover:"#a64f45",label:"CLASS XII · CHEMISTRY"},
  {id:1207,classNo:12,title:"Biology",subject:"Biology",author:"NCERT",cover:"#56745c",label:"CLASS XII · BIOLOGY"},
  {id:1208,classNo:12,title:"Flamingo",subject:"English Core",author:"NCERT",cover:"#b76b4b",label:"CLASS XII · ENGLISH"},
  {id:1209,classNo:12,title:"Vistas",subject:"English Supplementary",author:"NCERT",cover:"#806b8c",label:"CLASS XII · ENGLISH"},
  {id:1210,classNo:12,title:"Themes in Indian History Part I",subject:"History",author:"NCERT",cover:"#8b7554",label:"CLASS XII · HISTORY"},
  {id:1211,classNo:12,title:"Themes in Indian History Part II",subject:"History",author:"NCERT",cover:"#987a50",label:"CLASS XII · HISTORY"},
  {id:1212,classNo:12,title:"Themes in Indian History Part III",subject:"History",author:"NCERT",cover:"#77634d",label:"CLASS XII · HISTORY"},
  {id:1213,classNo:12,title:"Fundamentals of Human Geography",subject:"Geography",author:"NCERT",cover:"#4f8190",label:"CLASS XII · GEOGRAPHY"},
  {id:1214,classNo:12,title:"India: People and Economy",subject:"Geography",author:"NCERT",cover:"#557d83",label:"CLASS XII · GEOGRAPHY"},
  {id:1215,classNo:12,title:"Microeconomics",subject:"Economics",author:"NCERT",cover:"#9a784d",label:"CLASS XII · ECONOMICS"},
  {id:1216,classNo:12,title:"Macroeconomics",subject:"Economics",author:"NCERT",cover:"#b18b54",label:"CLASS XII · ECONOMICS"},
  {id:1217,classNo:12,title:"Contemporary World Politics",subject:"Political Science",author:"NCERT",cover:"#74678c",label:"CLASS XII · POLITICAL SCIENCE"},
  {id:1218,classNo:12,title:"Business Studies Part I",subject:"Business Studies",author:"NCERT",cover:"#68765e",label:"CLASS XII · COMMERCE"},
  {id:1219,classNo:12,title:"Business Studies Part II",subject:"Business Studies",author:"NCERT",cover:"#5b725a",label:"CLASS XII · COMMERCE"},
  {id:1220,classNo:12,title:"Accountancy Part I",subject:"Accountancy",author:"NCERT",cover:"#9b625d",label:"CLASS XII · COMMERCE"},
  {id:1221,classNo:12,title:"Accountancy Part II",subject:"Accountancy",author:"NCERT",cover:"#8b554e",label:"CLASS XII · COMMERCE"},
  {id:1222,classNo:12,title:"Psychology",subject:"Psychology",author:"NCERT",cover:"#94704d",label:"CLASS XII · ELECTIVE"},
  // Additional stream-wise titles visible in the supplied Class 11/12 stream collections.
  {id:1123,classNo:11,title:"Aroh",subject:"Hindi Core",author:"NCERT",cover:"#94704d",label:"CLASS XI · HINDI"},
  {id:1124,classNo:11,title:"Antra",subject:"Hindi Elective",author:"NCERT",cover:"#94704d",label:"CLASS XI · HINDI"},
  {id:1125,classNo:11,title:"Antral",subject:"Hindi Supplementary",author:"NCERT",cover:"#9b625d",label:"CLASS XI · HINDI"},
  {id:1126,classNo:11,title:"Political Theory",subject:"Political Science",author:"NCERT",cover:"#74678c",label:"CLASS XI · ARTS"},
  {id:1127,classNo:11,title:"Introducing Sociology",subject:"Sociology",author:"NCERT",cover:"#8b7554",label:"CLASS XI · ARTS"},
  {id:1128,classNo:11,title:"Statistics for Economics",subject:"Economics",author:"NCERT",cover:"#9a784d",label:"CLASS XI · COMMERCE"},
  {id:1129,classNo:11,title:"Accountancy Part II",subject:"Accountancy",author:"NCERT",cover:"#8b554e",label:"CLASS XI · COMMERCE"},
  {id:1231,classNo:12,title:"Antra",subject:"Hindi Elective",author:"NCERT",cover:"#94704d",label:"CLASS XII · HINDI"},
  {id:1232,classNo:12,title:"Antral",subject:"Hindi Supplementary",author:"NCERT",cover:"#9b625d",label:"CLASS XII · HINDI"},
  {id:1233,classNo:12,title:"Indian Society",subject:"Sociology",author:"NCERT",cover:"#8b7554",label:"CLASS XII · ARTS"},
  {id:1234,classNo:12,title:"Social Change and Development in India",subject:"Sociology",author:"NCERT",cover:"#806b8c",label:"CLASS XII · ARTS"},
  {id:1235,classNo:12,title:"Politics in India Since Independence",subject:"Political Science",author:"NCERT",cover:"#74678c",label:"CLASS XII · ARTS"},
  {id:1236,classNo:12,title:"Statistics for Economics",subject:"Economics",author:"NCERT",cover:"#9a784d",label:"CLASS XII · COMMERCE"},
  {id:1237,classNo:12,title:"Introductory Macroeconomics",subject:"Economics",author:"NCERT",cover:"#b18b54",label:"CLASS XII · COMMERCE"}

];

let cart = JSON.parse(localStorage.getItem("kitabCrewCart") || "[]");
const pageName = document.body.dataset.page || "home";
const bookGrid = document.getElementById("bookGrid");
const cartOverlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let toastTimer;
const WHATSAPP_NUMBER = "918448818630";
function whatsappLink(message){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;}
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
function getBookStreams(book){
  const s=(book.subject||"").toLowerCase();
  const title=(book.title||"").toLowerCase();
  const arts=["history","geography","political science","sociology","psychology","hindi","sanskrit","english"];
  const science=["physics","chemistry","biology","mathematics"];
  const commerce=["accountancy","business studies","economics","mathematics","statistics"];
  const streams=[];
  if(arts.some(x=>s.includes(x)) || title.includes("world history") || title.includes("constitution")) streams.push("arts");
  if(science.some(x=>s.includes(x))) streams.push("science");
  if(commerce.some(x=>s.includes(x))) streams.push("commerce");
  return streams;
}
function bookCard(book){
  return `<article class="book-card"><div class="book-cover"><img class="book-cover-image" src="assets/covers/${book.image || (book.id + '.svg')}" alt="${book.title}, Class ${book.classNo} ${book.subject} textbook cover" loading="lazy"></div><div class="book-info"><div><h3>${book.title}</h3><p>Class ${book.classNo} · ${book.subject}</p></div></div><a class="add-button whatsapp-buy" href="${whatsappLink(`Hi KitabCrew! I want to enquire about ${book.title} (Class ${book.classNo}, ${book.subject}). Please share availability, price and delivery details.`)}" target="_blank" rel="noopener">☘ Enquire on WhatsApp</a></article>`;
}
function renderStreamBooks(){
  const host=document.getElementById("streamSections"); if(!host)return;
  const cls=Number(pageName.split("-")[1]);
  const groups=[
    {id:"arts",name:"Arts / Humanities",emoji:"🎨",desc:"Explore history, society, geography, languages and political thought."},
    {id:"science",name:"Science",emoji:"🔬",desc:"Build your concepts in physics, chemistry, biology and mathematics."},
    {id:"commerce",name:"Commerce",emoji:"📊",desc:"Strengthen your foundations in accounts, business and economics."}
  ];
  host.innerHTML=groups.map(group=>{
    const items=books.filter(b=>b.classNo===cls && getBookStreams(b).includes(group.id));
    return `<section class="stream-group" id="${group.id}"><div class="stream-heading"><div><p class="eyebrow">CLASS ${cls} COLLECTION</p><h2>${group.emoji} ${group.name}</h2><p>${group.desc}</p></div><span class="stream-count">${items.length} books</span></div><div class="book-grid">${items.map(bookCard).join("")}</div></section>`;
  }).join("");
}
function renderBooks(){
  if(pageName==="class-11"||pageName==="class-12"){renderStreamBooks();return;}
  if(!bookGrid)return;
  const search=document.getElementById("searchInput");
  const classFilter=document.getElementById("classFilter");
  const sortSelect=document.getElementById("sortSelect");
  const term=search?search.value.trim().toLowerCase():"";
  const fixedClass=pageName.startsWith("class-")?pageName.split("-")[1]:null;
  if(fixedClass && classFilter){classFilter.value=fixedClass;classFilter.disabled=true;}
  const classValue=fixedClass || (classFilter?classFilter.value:"all");
  const sort=sortSelect?sortSelect.value:"featured";
  let visible=books.filter(book=>(classValue==="all"||String(book.classNo)===classValue)&&(book.title+" "+book.author+" "+book.subject+" class "+book.classNo).toLowerCase().includes(term));
  if(pageName==="home")visible=visible.slice(0,6);
  bookGrid.innerHTML=visible.map(bookCard).join("");
  const empty=document.getElementById("emptyState");if(empty)empty.hidden=visible.length!==0;
  const heading=document.getElementById("catalogTitle");if(heading&&fixedClass)heading.innerHTML=`Class ${fixedClass} <em>collection!</em> 📚`;
}
function saveCart(){localStorage.setItem("kitabCrewCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(row=>row.id===id);if(item)item.qty+=1;else cart.push({id,qty:1});saveCart();showToast("Textbook added to your bag!");}
function changeQty(id,change){const item=cart.find(row=>row.id===id);if(!item)return;item.qty+=change;if(item.qty<=0)cart=cart.filter(row=>row.id!==id);saveCart();}
function renderCart(){const count=cart.reduce((sum,item)=>sum+item.qty,0);const countEl=document.getElementById("cartCount");if(countEl)countEl.textContent=count;const label=document.getElementById("cartItemLabel");if(label)label.textContent=`(${count})`;
 const rows=cart.map(item=>{const book=books.find(b=>b.id===item.id);if(!book)return "";return `<div class="cart-row"><div class="mini-cover"><img src="assets/covers/${book.image || (book.id + '.svg')}" alt="${book.title} cover"></div><div><strong>${book.title}</strong><small>Class ${book.classNo}</small><div class="qty-controls"><button data-qty="${book.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${book.id}" data-change="1">+</button></div><button class="remove-item" data-remove="${book.id}">Remove</button></div></div>`;}).join("");
 const items=document.getElementById("cartItems");if(items)items.innerHTML=rows||'<p class="empty-state">Your bag is waiting for a textbook.</p>';}
function openCart(){if(cartOverlay){cartOverlay.hidden=false;document.body.style.overflow="hidden";}}
function closeCart(){if(cartOverlay){cartOverlay.hidden=true;document.body.style.overflow="";}}
if(bookGrid)bookGrid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add));});
const cartItems=document.getElementById("cartItems");if(cartItems)cartItems.addEventListener("click",event=>{const qty=event.target.closest("[data-qty]"),remove=event.target.closest("[data-remove]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.change));if(remove){cart=cart.filter(item=>item.id!==Number(remove.dataset.remove));saveCart();}});
const searchInput=document.getElementById("searchInput");if(searchInput)searchInput.addEventListener("input",renderBooks);
const classFilter=document.getElementById("classFilter");if(classFilter)classFilter.addEventListener("change",renderBooks);
const sortSelect=document.getElementById("sortSelect");if(sortSelect)sortSelect.addEventListener("change",renderBooks);
const openCartButton=document.getElementById("openCart");if(openCartButton)openCartButton.addEventListener("click",openCart);
["closeCart","closeCartX"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("click",closeCart);});

const form=document.getElementById("contactForm");if(form)form.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(form);const message=`Hi KitabCrew!\nName: ${data.get("name")||""}\nEmail: ${data.get("email")||""}\nMessage: ${data.get("message")||""}`;window.open(whatsappLink(message),"_blank","noopener");});
const sellForm=document.getElementById("sellForm");if(sellForm)sellForm.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(sellForm);const fields=[["Name","name"],["Phone / WhatsApp","phone"],["Class","class"],["Stream","stream"],["Book names","books"],["Number of books","quantity"],["Condition","condition"],["Expected price","price"],["Area","area"],["Additional notes","notes"]];const details=fields.map(([label,key])=>`${label}: ${data.get(key)||"Not provided"}`).join("\n");const message=`Hi KitabCrew! I would like to sell my old books.\n\n${details}\n\nPlease let me know the next steps. Thank you!`;window.open(whatsappLink(message),"_blank","noopener");});
const menu=document.getElementById("menuToggle");if(menu)menu.addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
renderBooks();renderCart();

// Mansi floating bookstore assistant
const mansiToggle=document.getElementById("mansiToggle"),mansiPanel=document.getElementById("mansiPanel"),mansiClose=document.getElementById("mansiClose");
function setMansi(open){if(!mansiPanel||!mansiToggle)return;mansiPanel.hidden=!open;mansiToggle.setAttribute("aria-expanded",String(open));}
if(mansiToggle)mansiToggle.addEventListener("click",()=>setMansi(mansiPanel.hidden));
if(mansiClose)mansiClose.addEventListener("click",()=>setMansi(false));

// Mansi price enquiry: answer common questions and pass exact requests to WhatsApp.
const mansiPriceForm=document.getElementById("mansiPriceForm");
if(mansiPriceForm)mansiPriceForm.addEventListener("submit",event=>{event.preventDefault();const field=mansiPriceForm.elements.item;const item=field.value.trim();if(!item)return;const reply=document.getElementById("mansiReply");const lower=item.toLowerCase();let answer="I’ll help you check the latest price for "+item+". Our team can confirm today's stock and exact price on WhatsApp.";if(lower.includes("register"))answer="Register books are available from ₹29 to ₹199, depending on size and pages. 🎁 Buy 12 register books and get 1 free! Tap WhatsApp to confirm your selection.";else if(lower.includes("pen"))answer="We have blue, black and red pens, including packets. Ask our team on WhatsApp for current brands and prices.";else if(lower.includes("a4")||lower.includes("a3")||lower.includes("sheet"))answer="We have A4 and A3 sheets. Message our team for pack sizes and today's price.";else if(lower.includes("file")||lower.includes("fevicol")||lower.includes("glue")||lower.includes("notebook")||lower.includes("pencil"))answer="We have project files, file pages, notebooks, pencils, glue, Fevicol and more. Our team can confirm current options and prices.";if(reply)reply.textContent=answer;const link=whatsappLink(`Hi KitabCrew! I am asking Mansi for the price of: ${item}. Please share the latest price, available options, stock and applicable offers.`);let old=document.getElementById("mansiPriceWhatsApp");if(old)old.remove();const a=document.createElement("a");a.id="mansiPriceWhatsApp";a.className="mansi-price-link";a.href=link;a.target="_blank";a.rel="noopener";a.textContent="Continue to WhatsApp for price ↗";reply?.after(a);a.click();});
