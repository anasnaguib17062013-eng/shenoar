// بيانات التجربة — استبدلها ببيانات من API لاحقًا
const providers = [
  { id:1, name: 'محمد الكهربائي', category:'كهربائي', area:'المنصورة', price:150, phone:'01012345678' },
  { id:2, name: 'أحمد السباك', category:'سباك', area:'المنصورة', price:120, phone:'01022223333' },
  { id:3, name: 'علي النقاش', category:'نقاش', area:'الإسكندرية', price:200, phone:'01033334444' },
  { id:4, name: 'سعيد النجار', category:'نجار', area:'المنصورة', price:180, phone:'01044445555' },
  { id:5, name: 'محمود الحداد', category:'حداد', area:'القاهرة', price:170, phone:'01055556666' },
  { id:6, name: 'يوسف ستاير', category:'نجار ستاير', area:'المنصورة', price:220, phone:'01066667777' },
  { id:7, name: 'فاطمة الكهربائي', category:'كهربائي', area:'القاهرة', price:160, phone:'01077778888' },
];

const tpl = document.getElementById('cardTpl');
const results = document.getElementById('results');
const areaInput = document.getElementById('areaInput');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');

function render(list){
  results.innerHTML = '';
  if(!list.length){
    results.innerHTML = '<div class="card"><div style="flex:1;color:var(--muted)">لا توجد نتائج — جرّب تغيير المنطقة أو نوع الخدمة.</div></div>';
    return;
  }
  list.forEach(p => {
    const node = tpl.content.cloneNode(true);
    node.querySelector('.avatar').textContent = p.name.trim().split(' ')[0].slice(0,1);
    node.querySelector('.name').textContent = p.name;
    node.querySelector('.price').textContent = p.price + ' ج.م';
    node.querySelector('.cat').textContent = p.category;
    node.querySelector('.area').textContent = p.area;
    const call = node.querySelector('.call');
    call.href = 'tel:' + p.phone;
    call.addEventListener('click', ()=>{/* tel link */});
    const copyBtn = node.querySelector('.copy');
    copyBtn.addEventListener('click', ()=>{
      navigator.clipboard?.writeText(p.phone).then(()=>{
        alert('تم نسخ الرقم: ' + p.phone);
      }).catch(()=>{
        prompt('انسخ الرقم يدوياً:', p.phone);
      });
    });
    results.appendChild(node);
  });
}

function filterProviders(){
  const area = areaInput.value.trim();
  const cat = categorySelect.value;
  let list = providers.filter(p => {
    if(area && p.area.indexOf(area) === -1) return false;
    if(cat !== 'all' && p.category !== cat) return false;
    return true;
  });
  render(list);
}

// Events
searchBtn.addEventListener('click', filterProviders);
resetBtn.addEventListener('click', ()=>{
  areaInput.value='';
  categorySelect.value='all';
  render(providers);
});

// initial render
render(providers);
