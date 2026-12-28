"use strict";
// ข้อมูลสถานที่ท่องเที่ยว แยกจากส่วนควบคุมหน้าเว็บ เพื่อให้แก้ไขได้ง่าย
const destinations = [
  {id:"bangkok",name:"กรุงเทพมหานคร",english:"Bangkok",region:"ภาคกลาง",category:"city",landmark:"วัดอรุณราชวราราม",image:"bangkok.jpg",alt:"พระปรางค์วัดอรุณริมแม่น้ำเจ้าพระยา",description:"เมืองหลวงที่ผสานวัดโบราณ วิถีชีวิตริมแม่น้ำ และย่านอาหารริมทาง",duration:"2–3 วัน",season:"พ.ย.–ก.พ.",about:"กรุงเทพฯ เป็นจุดเริ่มต้นที่ดีสำหรับการท่องเที่ยวไทย สัมผัสวัดอรุณอันโดดเด่นบนฝั่งธนบุรี ข้ามแม่น้ำไปยังวัดโพธิ์และพระบรมมหาราชวัง แล้วเดินชิมอาหารที่เยาวราช",highlights:["วัดอรุณและแม่น้ำเจ้าพระยา","วัดโพธิ์และพระบรมมหาราชวัง","เยาวราชและตลาดท้องถิ่น"],transport:"ใช้ BTS, MRT และเรือโดยสารแม่น้ำเจ้าพระยา",food:"ผัดไทย ก๋วยเตี๋ยว และอาหารริมทางเยาวราช",tip:"แต่งกายสุภาพเมื่อเข้าวัด และตรวจสอบเวลาเปิดก่อนเดินทาง"},
  {id:"chiangmai",name:"เชียงใหม่",english:"Chiang Mai",region:"ภาคเหนือ",category:"mountain",landmark:"วัดพระธาตุดอยสุเทพ",image:"chiangmai.jpg",alt:"เจดีย์สีทองวัดพระธาตุดอยสุเทพ",description:"เมืองล้านนา วัดคู่บ้านคู่เมือง ภูเขาสูงและอาหารเหนือ",duration:"3–4 วัน",season:"พ.ย.–ก.พ.",about:"เชียงใหม่มีทั้งเมืองเก่าและธรรมชาติบนภูเขา พระธาตุดอยสุเทพเป็นวัดสำคัญบนดอยที่มองเห็นทิวทัศน์เมือง สามารถจัดทริปเดินชมวัดในคูเมือง พักคาเฟ่ และไปเที่ยวดอยอินทนนท์",highlights:["วัดพระธาตุดอยสุเทพ","เมืองเก่าและวัดพระสิงห์","ดอยอินทนนท์"],transport:"รถแดง รถเช่าหรือรถรับส่ง เหมาะกับการเดินทางนอกเมือง",food:"ข้าวซอย ไส้อั่ว น้ำพริกหนุ่ม",tip:"พื้นที่สูงอากาศเย็นกว่าตัวเมือง เตรียมเสื้อกันหนาว"},
  {id:"krabi",name:"กระบี่",english:"Krabi",region:"ภาคใต้",category:"beach",landmark:"หาดไร่เลย์",image:"krabi.jpg",alt:"หาดไร่เลย์และภูเขาหินปูนริมทะเล",description:"ทะเลอันดามันใส หน้าผาหินปูน และเรือหางยาว",duration:"3–4 วัน",season:"พ.ย.–เม.ย.",about:"กระบี่โดดเด่นด้วยภูเขาหินปูนและชายหาดสีขาว ไร่เลย์เข้าถึงได้ทางเรือ เหมาะกับการเดินเล่น พายเรือคายัค และชมพระอาทิตย์ตก หากมีเวลาเพิ่มสามารถเที่ยวเกาะในอันดามัน",highlights:["หาดไร่เลย์","อ่าวนาง","หมู่เกาะพีพี"],transport:"จากสนามบินกระบี่ไปอ่าวนาง แล้วต่อเรือไปไร่เลย์",food:"อาหารทะเล แกงส้มใต้ โรตี",tip:"ตรวจสอบสภาพคลื่นลม สวมชูชีพ และจองเรือกับผู้ให้บริการที่เหมาะสม"},
  {id:"ayutthaya",name:"พระนครศรีอยุธยา",english:"Ayutthaya",region:"ภาคกลาง",category:"city",landmark:"วัดไชยวัฒนาราม",image:"ayutthaya.jpg",alt:"โบราณสถานวัดไชยวัฒนารามในอยุธยา",description:"ย้อนรอยราชธานีเก่าผ่านโบราณสถานและวัดริมแม่น้ำ",duration:"1–2 วัน",season:"พ.ย.–ก.พ.",about:"อุทยานประวัติศาสตร์พระนครศรีอยุธยาเป็นพื้นที่เรียนรู้ประวัติศาสตร์ราชธานีเก่า วัดไชยวัฒนารามมีพระปรางค์และเจดีย์ที่งดงาม ส่วนวัดมหาธาตุเป็นอีกจุดสำคัญสำหรับชมร่องรอยในอดีต",highlights:["วัดไชยวัฒนาราม","วัดมหาธาตุ","วัดพระศรีสรรเพชญ์"],transport:"เดินทางจากกรุงเทพฯ ด้วยรถไฟ รถตู้ หรือรถยนต์ แล้วใช้จักรยานหรือรถท้องถิ่น",food:"กุ้งแม่น้ำ โรตีสายไหม ก๋วยเตี๋ยวเรือ",tip:"อย่าปีนโบราณสถานหรือสัมผัสพระพุทธรูป และพกน้ำดื่ม"},
  {id:"phuket",name:"ภูเก็ต",english:"Phuket",region:"ภาคใต้",category:"beach",landmark:"แหลมพรหมเทพ",image:"phuket.jpg",alt:"ทิวทัศน์แหลมพรหมเทพและชายฝั่งภูเก็ต",description:"เกาะที่มีทั้งชายหาด จุดชมวิว และย่านเมืองเก่าสีสันสดใส",duration:"3–4 วัน",season:"พ.ย.–เม.ย.",about:"ภูเก็ตเหมาะกับทริปที่ผสมทั้งทะเลและวัฒนธรรม ชมพระอาทิตย์ตกที่แหลมพรหมเทพ เดินย่านเมืองเก่าเพื่อดูอาคารชิโนโปรตุกีส และเลือกพักผ่อนตามหาดที่เหมาะกับสไตล์ของคุณ",highlights:["แหลมพรหมเทพ","ย่านเมืองเก่าภูเก็ต","หาดกะตะและหาดกะรน"],transport:"เดินทางด้วยเครื่องบิน รถโดยสาร และรถท้องถิ่น",food:"หมี่ฮกเกี้ยน โอวต้าว ขนมอาโป๊ง",tip:"เผื่อเวลาเดินทางระหว่างหาด และเลือกจุดลงเล่นน้ำตามธงเตือน"},
  {id:"chiangrai",name:"เชียงราย",english:"Chiang Rai",region:"ภาคเหนือ",category:"mountain",landmark:"วัดร่องขุ่น",image:"chiangrai.jpg",alt:"สถาปัตยกรรมสีขาวของวัดร่องขุ่น",description:"งานศิลปะร่วมสมัย วัฒนธรรมล้านนา และภูเขาชายแดน",duration:"2–3 วัน",season:"พ.ย.–ก.พ.",about:"เชียงรายมีทั้งงานศิลปะและภูมิประเทศที่สวยงาม วัดร่องขุ่นโดดเด่นด้วยลวดลายสีขาวละเอียด ส่วนวัดร่องเสือเต้นและดอยตุงเป็นทางเลือกสำหรับทริปวัฒนธรรมและสวนบนภูเขา",highlights:["วัดร่องขุ่น","วัดร่องเสือเต้น","ดอยตุง"],transport:"บินหรือรถโดยสารเข้าเมือง ใช้รถเช่าหรือรถพร้อมคนขับสำหรับเส้นทางไกล",food:"อาหารล้านนา ข้าวกั้นจิ้น ไส้อั่ว",tip:"เคารพกฎการเข้าชมและข้อจำกัดการถ่ายภาพภายในวัด"},
  {id:"khaosok",name:"สุราษฎร์ธานี",english:"Surat Thani",region:"ภาคใต้",category:"nature",landmark:"เขื่อนเชี่ยวหลาน · เขาสก",image:"khaosok.jpg",alt:"ทะเลสาบเชี่ยวหลานท่ามกลางภูเขาหินปูน",description:"ทะเลสาบสีมรกต ป่าดิบชื้น และการพักผ่อนกลางธรรมชาติ",duration:"2–3 วัน",season:"ธ.ค.–เม.ย.",about:"เขาสกและทะเลสาบเชี่ยวหลานเป็นจุดหมายสำหรับผู้รักธรรมชาติ นั่งเรือชมภูเขาหินปูน พักแพริมทะเลสาบ และสัมผัสระบบนิเวศป่าเขาโดยใช้เส้นทางที่ได้รับอนุญาต",highlights:["เขื่อนรัชชประภา","ล่องเรือชมทะเลสาบเชี่ยวหลาน","เดินศึกษาธรรมชาติในเขาสก"],transport:"จากตัวเมืองสุราษฎร์ธานีไปท่าเรือเขื่อนรัชชประภา แล้วต่อเรือ",food:"อาหารปลา ผักพื้นถิ่น และอาหารใต้",tip:"จองแพหรือเรือล่วงหน้า ปฏิบัติตามคำแนะนำของเจ้าหน้าที่"},
  {id:"kanchanaburi",name:"กาญจนบุรี",english:"Kanchanaburi",region:"ภาคตะวันตก",category:"nature",landmark:"น้ำตกเอราวัณ",image:"kanchanaburi.jpg",alt:"น้ำตกเอราวัณและแอ่งน้ำสีเขียว",description:"น้ำตกกลางป่า แม่น้ำแคว และเส้นทางประวัติศาสตร์",duration:"2–3 วัน",season:"พ.ย.–ก.พ.",about:"กาญจนบุรีเหมาะกับการพักผ่อนนอกเมือง น้ำตกเอราวัณมีชั้นน้ำตกท่ามกลางป่าและแอ่งน้ำสีเขียว ขณะที่สะพานข้ามแม่น้ำแควเป็นสถานที่เรียนรู้ประวัติศาสตร์",highlights:["น้ำตกเอราวัณ","สะพานข้ามแม่น้ำแคว","พักผ่อนริมแม่น้ำ"],transport:"เดินทางจากกรุงเทพฯ ด้วยรถไฟหรือรถยนต์ ต่อรถท้องถิ่นสู่แหล่งท่องเที่ยว",food:"ปลาแม่น้ำและอาหารพื้นถิ่น",tip:"เช็กประกาศอุทยานและระดับน้ำก่อนเข้าเล่นน้ำ ไม่เดินนอกเส้นทาง"}
];
const labels = {city:"เมืองและวัฒนธรรม",mountain:"ภูเขา",beach:"ทะเล",nature:"ธรรมชาติ"};
const seasons = {
  cool:{image:"chiangmai.jpg",alt:"วัดพระธาตุดอยสุเทพ",label:"COOL SEASON",title:"อากาศเย็นสบาย เหมาะกับการเที่ยวเหนือ",text:"เดินชมเมืองเก่าเชียงใหม่และวัดในเชียงราย ชมวิวบนภูเขา และเพลิดเพลินกับอากาศเย็นในช่วงเช้า",tip:"เตรียมเสื้อกันหนาวสำหรับพื้นที่สูงและจองที่พักล่วงหน้าในช่วงเทศกาล"},
  hot:{image:"krabi.jpg",alt:"หาดไร่เลย์ กระบี่",label:"HOT SEASON",title:"พักร้อนริมทะเลสีคราม",text:"เที่ยวกระบี่และภูเก็ตในช่วงต้นฤดูร้อน สนุกกับกิจกรรมริมชายหาดและชมพระอาทิตย์ตก",tip:"เตรียมน้ำดื่ม ครีมกันแดด และตรวจสอบคลื่นลมก่อนลงเรือ"},
  rain:{image:"kanchanaburi.jpg",alt:"น้ำตกเอราวัณ",label:"RAINY SEASON",title:"พบความเขียวขจีของป่าและน้ำตก",text:"ฤดูฝนทำให้ธรรมชาติชุ่มฉ่ำ เหมาะกับการชมทิวทัศน์ในกาญจนบุรีและพักผ่อนท่ามกลางป่า",tip:"เลือกเส้นทางที่เปิดให้เข้าชมและหลีกเลี่ยงกิจกรรมทางน้ำเมื่อมีคำเตือน"}
};
const slides = [
  {image:"hero.jpg",location:"หมู่เกาะพีพี · กระบี่"},
  {image:"krabi.jpg",location:"หาดไร่เลย์ · กระบี่"},
  {image:"bangkok-evening.jpg",location:"วัดอรุณ · กรุงเทพมหานคร"},
  {image:"ayutthaya.jpg",location:"วัดไชยวัฒนาราม · อยุธยา"}
];
const credits = [{"name":"hero","title":"File:Koh PhiPhi Panorama.jpg - Wikimedia Commons","page":"https://commons.wikimedia.org/wiki/File%3AKoh_PhiPhi_Panorama.jpg"},{"name":"krabi","title":"Thailand uncovered | Audley Travel US","page":"https://www.audleytravel.com/us/thailand/tours/thailand-uncovered"},{"name":"bangkok","title":"23 x bezienswaardigheden in Thailand: wat zien & doen?","page":"https://www.reisroutes.be/blog/thailand/bezienswaardigheden-thailand/"},{"name":"chiangmai","title":"Wat Phra That Doi Suthep • Famous building/monument » outdooractive.com","page":"https://www.outdooractive.com/en/poi/chiang-mai/wat-phra-that-doi-suthep/802140708/"},{"name":"ayutthaya","title":"2 Day Guided Tour from Bangkok to Ayutthaya","page":"https://www.expedia.co.uk/things-to-do/2-day-guided-tour-from-bangkok-to-ayutthaya.a49739326.activity-details"},{"name":"phuket","title":"Phuket Must-See Day Tour: Chalong Temple, Promthep Cape, Old Town & Big Buddha | Thailand in Phuket | Pelago","page":"https://www.pelago.com/en-MY/activity/p74oijb1n-special-discount-phuket-must-see-day-tour-chalong-temple-promthep-cape-old-town-big-buddha-phuket/"},{"name":"khaosok","title":"Las deszczowy Khao Sok i jezioro Cheow Lan - Tajlandia | Wyprawy do Azji z DiscoverAsia","page":"https://discoverasia.com.pl/blog/najstarszy-las-deszczowy-w-tajlandii-khao-sok"},{"name":"chiangrai","title":"Wat rong khun : tous les informations à connaître","page":"https://www.3w-hotel.com/decouverte-du-wat-rong-khun-un-joyau-de-la-thailande.html"},{"name":"kanchanaburi","title":"แพ็คเกจทัวร์กาญจนบุรี น้ำตกเอราวัณ ล่องแพ 2 วัน 1 คืน","page":"https://www.opensmiletours.com/17921314/%E0%B9%81%E0%B8%9E%E0%B9%87%E0%B8%84%E0%B9%80%E0%B8%81%E0%B8%88%E0%B8%97%E0%B8%B1%E0%B8%A7%E0%B8%A3%E0%B9%8C%E0%B8%81%E0%B8%B2%E0%B8%8D%E0%B8%88%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B9%80%E0%B8%AD%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B1%E0%B8%93-%E0%B8%A5%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%81%E0%B8%9E-2-%E0%B8%A7%E0%B8%B1%E0%B8%99-1-%E0%B8%84%E0%B8%B7%E0%B8%99"},{"name":"food","title":"9Zaab Thai Street Food - Cambridge, MA","page":"https://www.9zaab.com/"},{"name":"bangkok-evening","title":"File:Golden light in golden land.jpg - Wikimedia Commons","page":"https://commons.wikimedia.org/wiki/File%3AGolden_light_in_golden_land.jpg"}];
// ฟังก์ชันช่วยอ่าน/เขียน Local Storage โดยไม่ทำให้เว็บหยุดทำงานเมื่อถูกปิดกั้น
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
let saved = new Set(readStorage("explore-thailand-saved", []).filter(id => destinations.some(d => d.id === id)));
let selectedFilter = "all", selectedSlide = 0, currentDetail = null, toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message; toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}
// Destination search and filter
function renderDestinations() {
  const term = $("#searchInput").value.trim().toLowerCase();
  const matches = destinations.filter(d => (selectedFilter === "all" || d.category === selectedFilter) &&
    [d.name,d.english,d.region,d.landmark,d.description,labels[d.category],...d.highlights].join(" ").toLowerCase().includes(term));
  $("#resultCount").textContent = matches.length + " จุดหมาย";
  $("#destinationGrid").innerHTML = matches.map((d,i) => `
    <article class="destination-card" style="animation-delay:${i*35}ms">
      <div class="card-photo"><img src="images/${d.image}" alt="${d.alt}" loading="lazy"><span class="card-category">${labels[d.category]}</span>
        <button class="favorite-button ${saved.has(d.id)?"selected":""}" data-favorite="${d.id}" aria-pressed="${saved.has(d.id)}" aria-label="${saved.has(d.id)?"นำออกจาก":"เพิ่มไปยัง"}รายการโปรด ${d.name}">${saved.has(d.id)?"♥":"♡"}</button></div>
      <div class="card-info"><p class="en-name">${d.english} · ${d.region}</p><h3>${d.name}</h3><p>${d.description}</p><div class="card-meta"><span>◷ ${d.duration}</span><span>☀ ${d.season}</span></div><button class="card-link" data-detail="${d.id}">ดูรายละเอียด</button></div>
    </article>`).join("") || '<div class="empty-state"><h3>ไม่พบจุดหมาย</h3><p>ลองเปลี่ยนคำค้นหาหรือเลือกหมวดอื่น</p><button class="text-button" id="resetFilter">แสดงสถานที่ทั้งหมด</button></div>';
}
function chooseFilter(filter, clearSearch=false) {
  selectedFilter = filter;
  if (clearSearch) $("#searchInput").value = "";
  $$("#filters button").forEach(b => { const active = b.dataset.filter === filter; b.classList.toggle("active",active); b.setAttribute("aria-pressed",String(active)); });
  renderDestinations();
}
$("#filters").addEventListener("click", e => { const b=e.target.closest("button[data-filter]"); if(b) chooseFilter(b.dataset.filter); });
$("#searchInput").addEventListener("input",renderDestinations);
$("#destinationGrid").addEventListener("click",e => {
  const fav=e.target.closest("[data-favorite]"), detail=e.target.closest("[data-detail]");
  if(fav) { toggleSaved(fav.dataset.favorite); const replacement=$(`[data-favorite="${fav.dataset.favorite}"]`); replacement?.focus(); }
  if(detail) openDetail(detail.dataset.detail);
  if(e.target.closest("#resetFilter")) chooseFilter("all",true);
});
$$("[data-jump]").forEach(b => b.addEventListener("click",()=>{chooseFilter(b.dataset.jump,true); $("#destinations").scrollIntoView();}));
function toggleSaved(id) {
  const d=destinations.find(d=>d.id===id); if(!d)return;
  if(saved.has(id)){saved.delete(id);showToast("นำ "+d.name+" ออกจากทริปแล้ว");}
  else {saved.add(id);showToast("บันทึก "+d.name+" ในทริปของฉันแล้ว");}
  saveStorage("explore-thailand-saved",[...saved]); updateSaved();
}
function updateSaved() {
  $("#savedCount").textContent=saved.size; renderDestinations();
  const list=destinations.filter(d=>saved.has(d.id));
  $("#savedList").innerHTML=list.map(d=>`<div class="saved-item"><img src="images/${d.image}" alt="${d.alt}"><button data-saved-detail="${d.id}">${d.name}<small>${d.landmark}</small></button><button class="outline-button" data-remove="${d.id}" aria-label="นำ ${d.name} ออก">ลบ</button></div>`).join("") || "<p>ยังไม่มีจุดหมาย กดหัวใจบนสถานที่ที่คุณชอบเพื่อเริ่มวางแผนทริป</p>";
  $("#clearSaved").disabled=saved.size===0;
  const detailButton=$("#detailSave");
  if(detailButton && currentDetail){detailButton.textContent=saved.has(currentDetail)?"♥ นำออกจากทริป":"♡ บันทึกลงทริป";detailButton.setAttribute("aria-pressed",String(saved.has(currentDetail)));}
}
function closeDialog(dialog){if(dialog.open)dialog.close();}
function openDetail(id) {
  const d=destinations.find(d=>d.id===id); if(!d)return;
  closeDialog($("#savedDialog")); currentDetail=id;
  $("#detailContent").innerHTML=`<img class="dialog-cover" src="images/${d.image}" alt="${d.alt}"><div class="dialog-body">
    <p class="eyebrow">${d.english.toUpperCase()} · ${d.region}</p><h2 id="detailTitle">${d.name}</h2><p><strong>${d.landmark}</strong></p><div class="detail-meta"><span>${labels[d.category]}</span><span>แนะนำ ${d.duration}</span><span>ช่วงเที่ยว ${d.season}</span></div>
    <p>${d.about}</p><div class="detail-grid"><div class="detail-block"><h3>สถานที่แนะนำ</h3><ul>${d.highlights.map(h=>"<li>"+h+"</li>").join("")}</ul></div><div class="detail-block"><h3>การเดินทาง</h3><p>${d.transport}</p></div><div class="detail-block"><h3>อาหารที่ควรลอง</h3><p>${d.food}</p></div><div class="detail-block"><h3>สิ่งที่ควรรู้</h3><p>${d.tip}</p></div></div>
    <div class="dialog-actions"><button id="detailSave" class="primary-button" aria-pressed="${saved.has(d.id)}">${saved.has(d.id)?"♥ นำออกจากทริป":"♡ บันทึกลงทริป"}</button><a class="outline-button" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.landmark+" "+d.name+" Thailand")}" target="_blank" rel="noopener noreferrer">ดูแผนที่</a></div></div>`;
  $("#detailDialog").setAttribute("aria-labelledby","detailTitle"); $("#detailDialog").showModal();
  $("#detailSave").addEventListener("click",()=>toggleSaved(id));
}
$("#savedButton").addEventListener("click",()=>{$("#savedDialog").showModal();});
$("#savedList").addEventListener("click",e=>{
  const remove=e.target.closest("[data-remove]"), detail=e.target.closest("[data-saved-detail]");
  if(remove)toggleSaved(remove.dataset.remove);if(detail)openDetail(detail.dataset.savedDetail);
});
$("#clearSaved").addEventListener("click",()=>{saved.clear();saveStorage("explore-thailand-saved",[]);updateSaved();showToast("ล้างรายการทริปแล้ว");});
$$("dialog").forEach(dialog=>{
  dialog.querySelector("[data-close]").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
});
$("#creditList").innerHTML=credits.map(c=>`<li><a href="${c.page}" target="_blank" rel="noopener noreferrer">${c.title}</a></li>`).join("");
$("#creditsButton").addEventListener("click",()=>$("#creditsDialog").showModal());
// Hero image gallery
function setSlide(index) {
  selectedSlide=(index+slides.length)%slides.length;
  const slide=slides[selectedSlide];
  $("#heroImage").style.backgroundImage=`url("images/${slide.image}")`;
  $("#heroLocation").textContent=slide.location;
  $$(".dot").forEach((d,i)=>{d.classList.toggle("active",i===selectedSlide);d.setAttribute("aria-pressed",String(i===selectedSlide));});
}
$("#slideDots").innerHTML=slides.map((s,i)=>`<button class="dot" data-slide="${i}" aria-label="แสดงภาพ ${s.location}" aria-pressed="false"></button>`).join("");
$("#slideDots").addEventListener("click",e=>{const dot=e.target.closest("[data-slide]");if(dot)setSlide(Number(dot.dataset.slide));});
$("#prevSlide").addEventListener("click",()=>setSlide(selectedSlide-1));
$("#nextSlide").addEventListener("click",()=>setSlide(selectedSlide+1));setSlide(0);
// Theme and mobile navigation
function setTheme(dark) {
  document.body.classList.toggle("dark",dark);
  $("#themeButton").textContent=dark?"☀":"☾";$("#themeButton").setAttribute("aria-label",dark?"เปิดโหมดสว่าง":"เปิดโหมดมืด");
  saveStorage("explore-thailand-dark",dark);
}
setTheme(readStorage("explore-thailand-dark",false)===true);
$("#themeButton").addEventListener("click",()=>setTheme(!document.body.classList.contains("dark")));
function closeMenu(){ $("#navLinks").classList.remove("open");$("#menuButton").setAttribute("aria-expanded","false");$("#menuButton").setAttribute("aria-label","เปิดเมนู"); }
$("#menuButton").addEventListener("click",()=>{const open=$("#navLinks").classList.toggle("open");$("#menuButton").setAttribute("aria-expanded",String(open));$("#menuButton").setAttribute("aria-label",open?"ปิดเมนู":"เปิดเมนู");});
$$("#navLinks a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
// Seasonal tabs
$$(".season-tab").forEach(button=>button.addEventListener("click",()=>{
  const season=seasons[button.dataset.season];
  $$(".season-tab").forEach(b=>{b.classList.toggle("active",b===button);b.setAttribute("aria-pressed",String(b===button));});
  $("#seasonImage").src="images/"+season.image;$("#seasonImage").alt=season.alt;$("#seasonLabel").textContent=season.label;$("#seasonTitle").textContent=season.title;$("#seasonText").textContent=season.text;$("#seasonTip").textContent=season.tip;
}));
// Travel checklist
const checkboxes=$$("#checklist input");
const checked=readStorage("explore-thailand-checklist",[]);
checkboxes.forEach(box=>{box.checked=Array.isArray(checked)&&checked.includes(box.value);box.addEventListener("change",updateChecklist);});
function updateChecklist(){
  const done=checkboxes.filter(box=>box.checked).map(box=>box.value);
  $("#checkCount").textContent=done.length+" / "+checkboxes.length+" รายการ";
  $("#checkBar").style.width=done.length/checkboxes.length*100+"%";saveStorage("explore-thailand-checklist",done);
}
function onScroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  $("#progressBar").style.width=(max>0?scrollY/max*100:0)+"%";$("#backTop").hidden=scrollY<550;
  const sections=$$("#navLinks a");let current=sections[0];
  sections.forEach(a=>{if($(a.getAttribute("href")).getBoundingClientRect().top<=130) current=a;});
  sections.forEach(a=>a.classList.toggle("current",a===current));
}
window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);
$("#backTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
updateSaved();updateChecklist();onScroll();
