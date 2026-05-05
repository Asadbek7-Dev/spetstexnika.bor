const machines = [
    { model:'EW60 Mini', weight:6, bucket:0.25, type:'Balonli', img:'https://via.placeholder.com/400x250?text=Volvo+EW60' },
    { model:'EW140', weight:14, bucket:0.65, type:'Balonli', img:'https://via.placeholder.com/400x250?text=Volvo+EW140' },
    { model:'EC210', weight:21, bucket:1.1, type:'Sepli', img:'https://via.placeholder.com/400x250?text=Volvo+EC210' },
    { model:'EC480', weight:48, bucket:3.0, type:'Sepli', img:'https://via.placeholder.com/400x250?text=Volvo+EC480' }
];

let filterType = 'all';

function renderData() {
    const wLimit = document.getElementById('weight-range').value;
    document.getElementById('weight-text').innerText = wLimit;
    const grid = document.getElementById('catalog');
    grid.innerHTML = '';

    const filtered = machines.filter(m => 
        (filterType === 'all' || m.type === filterType) && m.weight <= wLimit
    );

    filtered.forEach(m => {
        grid.innerHTML += `
            <div class="card">
                <div class="card-img" style="background-image: url('${m.img}')"></div>
                <div class="card-info">
                    <h3>Volvo ${m.model}</h3>
                    <p>⚖️ Vazni: ${m.weight} t</p>
                    <p>📦 Kovush: ${m.bucket} m³</p>
                    <p>⚙️ Tizim: ${m.type}</p>
                    <button class="rent-btn" onclick="window.location.href='tel:+998770909020'">IJARA OLISH</button>
                </div>
            </div>`;
    });
}

function setType(type, btn) {
    filterType = type;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    renderData();
}

function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.getElementById('mode-toggle').innerText = isDark ? '🌙' : '☀️';
}

renderData();