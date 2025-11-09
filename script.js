/* ===================================================
   GLOBAL DATA
=================================================== */
const BRANDS = {
  'GITS': [
    { id:'GITS-001', name: 'Basundi Mix 125 G', price: 99 },
    { id:'GITS-002', name: 'Dahi Vada Mix 200 G', price: 110 },
    { id:'GITS-003', name: 'Idli Mix 200 G', price: 80 },
    { id:'GITS-004', name: 'Khamman Dhokla Mix 180 G', price: 75 },
    { id:'GITS-005', name: 'Khatta Dhokla Mix 200 G', price: 75 },
    { id:'GITS-006', name: 'Kheer Mix Rice 100 G', price: 75 },
    { id:'GITS-007', name: 'Rabadi Mix 100 G', price: 99 },
    { id:'GITS-008', name: 'Rava Dosa Mix 200 G', price: 80 },
    { id:'GITS-009', name: 'Rava Idli Mix 200 G', price: 80 },
    { id:'GITS-010', name: 'Kheer Mix Vermicelli 100 G', price: 75 },
    { id:'GITS-011', name: 'Sonpapadi 250 G', price: 75 },
    { id:'GITS-012', name: 'Dosa Mix 200 G Stand Up', price: 80 },
    { id:'GITS-013', name: 'Gulab Jamun Stand Up 200 G', price: 125 },
    { id:'GITS-014', name: 'Gulab Jamun Mix 500 G Pouch', price: 245 },
    { id:'GITS-015', name: 'Gulab Jamun Mix 100 G Pouch', price: 85 },
    { id:'GITS-016', name: 'Gulab Jamun 225 G Can', price: 65 },
    { id:'GITS-017', name: 'Gulab Jamun 500 G Can', price: 125 },
    { id:'GITS-018', name: 'Rasgulla 500 G Can', price: 125 },
    { id:'GITS-019', name: 'Ghee 1 Ltr Jar', price: 755 },
    { id:'GITS-020', name: 'Ghee 100 ml Jar', price: 99 },
    { id:'GITS-021', name: 'Ghee 200 ml Jar', price: 175 },
    { id:'GITS-022', name: 'Ghee 500 ml Jar', price: 385 },
    { id:'GITS-023', name: 'Ghee 20 ml Pouch', price: 20 }
  ],
  'SAWAI': [
    { id:'SAWAI-001', name:'Bharali Wangi', price:30 },
    { id:'SAWAI-002', name:'Shev Bhaji', price:30 },
    { id:'SAWAI-003', name:'Pav Bhaji', price:30 },
    { id:'SAWAI-004', name:'Kolhapuri Misal', price:30 },
    { id:'SAWAI-005', name:'Nashik Misal', price:30 },
    { id:'SAWAI-006', name:'Puneri Misal', price:30 },
    { id:'SAWAI-007', name:'Veg Biryani', price:30 },
    { id:'SAWAI-008', name:'Fish Fry', price:30 },
    { id:'SAWAI-009', name:'Fish Rassa', price:30 },
    { id:'SAWAI-010', name:'Anda Rassa', price:30 },
    { id:'SAWAI-011', name:'Chicken Biryani', price:30 },
    { id:'SAWAI-012', name:'Chicken Rassa Kolhapuri', price:30 },
    { id:'SAWAI-013', name:'Chicken Rassa Malvani', price:30 },
    { id:'SAWAI-014', name:'Chicken Rassa Khandeshi', price:30 },
    { id:'SAWAI-015', name:'Chicken Sukkha', price:30 },
    { id:'SAWAI-016', name:'Mutton Biryani', price:30 },
    { id:'SAWAI-017', name:'Mutton Rassa Kolhapuri', price:30 },
    { id:'SAWAI-018', name:'Mutton Rassa Khandeshi', price:30 },
    { id:'SAWAI-019', name:'Mutton Sukkha', price:30 },
    { id:'SAWAI-020', name:'Dhangari Mutton Kalwan', price:30 },
    { id:'SAWAI-021', name:'Kolhapuri Thecha 30', price:30 },
    { id:'SAWAI-022', name:'Kolhapuri Thecha 17', price:17 },
    { id:'SAWAI-023', name:'Javas Chutney', price:50 },
    { id:'SAWAI-024', name:'Karala Chutney', price:50 },
    { id:'SAWAI-025', name:'Shengdana Chutney', price:50 },
    { id:'SAWAI-026', name:'Lasun Chutney', price:50 },
    { id:'SAWAI-027', name:'Kal Watan', price:25 },
    { id:'SAWAI-028', name:'Lal Watan', price:25 },
    { id:'SAWAI-029', name:'Kanda Lasun 15 Gm', price:10 },
    { id:'SAWAI-030', name:'Kanda Lasun 200 Gm', price:63 },
    { id:'SAWAI-031', name:'Kala Masala 20 Gm', price:10 },
    { id:'SAWAI-032', name:'Kala Masala 200 Gm', price:120 },
    { id:'SAWAI-033', name:'Chicken Rassa Saoji', price:30 },
    { id:'SAWAI-034', name:'Mutton Rassa Saoji', price:30 },
    { id:'SAWAI-035', name:'Chicken Rassa Varhadi', price:30 },
    { id:'SAWAI-036', name:'Mutton Rassa Varhadi', price:30 },
    { id:'SAWAI-037', name:'Kanda Lasun 500 Gm', price:120 },
    { id:'SAWAI-038', name:'Red Chilli 200 Gm', price:120 },
    { id:'SAWAI-039', name:'Haldi Powder 200 Gm', price:110 },
    { id:'SAWAI-040', name:'Dhana Powder 200 Gm', price:85 },
    { id:'SAWAI-041', name:'Goda Masala 200 Gm', price:86 },
    { id:'SAWAI-042', name:'Mango Pickle 200 Gm Jar', price:65 }
  ]
};

let cart = []
let shopData = []
/* ===================================================
   THEME TOGGLE
=================================================== */
const themeBtn = document.getElementById('themeToggle');
if (themeBtn) {
  themeBtn.onclick = () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    themeBtn.textContent = document.body.classList.contains('dark') ? '🌙' : '☀️';
  };
}

/* ===================================================
   PRODUCTS PAGE
=================================================== */
const productList = document.getElementById('productList');
if (productList) {
  document.querySelectorAll('.brand-btn').forEach(btn => {
    btn.onclick = () => loadBrand(btn.dataset.brand);
  });
  const proceedBtn = document.getElementById('proceedOrder');
  proceedBtn.onclick = () => {
    saveShopInfo();
    localStorage.setItem('cart', JSON.stringify(cart));
    location.href = 'order.html';
  };
  document.querySelectorAll('#shopForm input, #shopForm textarea').forEach(inp=>{
    inp.oninput = () => {
      const filled = [...document.querySelectorAll('#shopForm input, #shopForm textarea')].every(i=>i.value.trim()!=='');
      proceedBtn.disabled = !filled || !cart.length;
    };
  });
  if (shopData.shopName) fillShopForm();
}

/* load products */
function loadBrand(brand){
  productList.innerHTML='';
  BRANDS[brand].forEach((p,i)=>{
    const card=document.createElement('div');
    card.className='product-card';
    card.innerHTML=`<h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <input type="number" id="q${p.id}" min="1" placeholder="Qty" style="width:60px;">
      <button>Add</button>`;
    card.querySelector('button').onclick=()=>{
      const q=Number(document.getElementById(`q${p.id}`).value);
      if(q>0){
        cart.push({sr:cart.length+1, name:p.name, qty:q, brand, scheme:'----'});
        localStorage.setItem('cart',JSON.stringify(cart));
        alert(`${p.name} added!`);
        document.getElementById('proceedOrder').disabled=false;
      } else alert('Enter quantity');
    };
    productList.appendChild(card);
  });
}

/* form helpers */
function saveShopInfo(){
  const data={
    date:document.getElementById('orderDate').value,
    shopName:document.getElementById('shopName').value,
    contact:document.getElementById('contactNumber').value,
    address:document.getElementById('address').value
  };
  localStorage.setItem('shopData',JSON.stringify(data));
}
function fillShopForm(){
  document.getElementById('orderDate').value=shopData.date||'';
  document.getElementById('shopName').value=shopData.shopName||'';
  document.getElementById('contactNumber').value=shopData.contact||'';
  document.getElementById('address').value=shopData.address||'';
}

/* ===================================================
   ORDER PAGE
=================================================== */
if (document.getElementById('orderTable')){
  shopData=JSON.parse(localStorage.getItem('shopData')||'{}');
  cart=JSON.parse(localStorage.getItem('cart')||'[]');
  document.getElementById('infoDate').textContent=shopData.date||'';
  document.getElementById('infoShop').textContent=shopData.shopName||'';
  document.getElementById('infoContact').textContent=shopData.contact||'';
  document.getElementById('infoAddress').textContent=shopData.address||'';
  const orderNo=(Number(localStorage.getItem('lastOrderNo')||0)+1);
  document.getElementById('orderNo').textContent=orderNo;
  localStorage.setItem('lastOrderNo',orderNo);

  const tbody=document.querySelector('#orderTable tbody');
  cart.forEach((c,i)=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`<td>${i+1}</td><td>${c.name}</td><td>${c.qty}</td><td>${c.brand}</td><td>${c.scheme}</td>`;
    tbody.appendChild(tr);
  });

  document.getElementById('orderNow').onclick=()=>{
    generateExcelAndWhatsApp();
  };
}

/* Excel + WhatsApp */
function generateExcelAndWhatsApp(){
  const wsData=[["Sr.No","Item","Quantity","Brand","Scheme"]];
  cart.forEach(c=>wsData.push([c.sr,c.name,c.qty,c.brand,c.scheme]));
  const wb=XLSX.utils.book_new();
  const ws=XLSX.utils.aoa_to_sheet(wsData);
  XLSX.utils.book_append_sheet(wb,ws,"Order");
  const fileName=`Order_${shopData.shopName||'Shop'}_${shopData.date||Date.now()}.xlsx`;
  XLSX.writeFile(wb,fileName);

  const msg=`Shop: ${shopData.shopName}\nContact: ${shopData.contact}\nAddress: ${shopData.address}\nDate: ${shopData.date}`;
  const phone='919503984711';
  const url=`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url,'_blank');
}

/* load SheetJS (for Excel) */
(function(){
  const s=document.createElement('script');
  s.src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
  document.head.appendChild(s);
})();