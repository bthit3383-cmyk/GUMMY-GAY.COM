// script.js
async function loadScripts() {
    const res = await fetch('data.json');
    const data = await res.json();
    
    // ค้นหาในหน้า Index
    const input = document.getElementById('search');
    if(input) {
        input.oninput = (e) => {
            const filtered = data.scripts.filter(s => s.name.toLowerCase().includes(e.target.value.toLowerCase()));
            document.getElementById('results').innerHTML = filtered.map(s => `<div class="card"><h3>${s.name}</h3><a href="${s.link}">ดาวน์โหลด</a></div>`).join('');
        };
    }
    
    // แสดงเฉพาะหน้า Thai
    const thaiDiv = document.getElementById('thai-scripts');
    if(thaiDiv) {
        const thaiOnly = data.scripts.filter(s => s.thai_version === true);
        thaiDiv.innerHTML = thaiOnly.map(s => `<div class="card"><h3>${s.name} (แปลไทย)</h3><p>${s.thai_desc}</p></div>`).join('');
    }
}
loadScripts();
