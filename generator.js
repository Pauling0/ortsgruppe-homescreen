// ============================================================
// PARTEIEN
// ============================================================
const PARTIES = [
    { id: 'neutral', name: 'Neutral', initials: '•', color: '#1a1a1a', text: '#ffffff' },
    { id: 'spd', name: 'SPD', initials: 'SPD', color: '#E3000F', text: '#ffffff' },
    { id: 'cdu', name: 'CDU', initials: 'CDU', color: '#000000', text: '#ffffff' },
    { id: 'csu', name: 'CSU', initials: 'CSU', color: '#0080C8', text: '#ffffff' },
    { id: 'gruene', name: 'Bündnis 90 / Die Grünen', initials: 'G', color: '#1FA12E', text: '#ffffff' },
    { id: 'fdp', name: 'FDP', initials: 'FDP', color: '#FFED00', text: '#000000' },
    { id: 'linke', name: 'Die Linke', initials: 'L', color: '#BE3075', text: '#ffffff' },
    { id: 'oedp', name: 'ÖDP', initials: 'ÖDP', color: '#FF6600', text: '#ffffff' },
    { id: 'fw', name: 'Freie Wähler', initials: 'FW', color: '#FF8C00', text: '#000000' },
    { id: 'volt', name: 'Volt', initials: 'V', color: '#502379', text: '#ffffff' },
];

// ============================================================
// ICONS — 24×24 viewBox
// Generic: outline path data, rendered in current color
// Brand:   solid color tile + white initial
// ============================================================
const ICONS_GENERIC = [
    { id: 'mail', name: 'Mail', path: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75' },
    { id: 'phone', name: 'Telefon', path: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
    { id: 'message', name: 'Chat', path: 'M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z' },
    { id: 'calendar', name: 'Kalender', path: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
    { id: 'document', name: 'Dokument', path: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z' },
    { id: 'newspaper', name: 'Zeitung', path: 'M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z' },
    { id: 'users', name: 'Personen', path: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z' },
    { id: 'megaphone', name: 'Megafon', path: 'M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46' },
    { id: 'vote', name: 'Wahl', path: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'heart', name: 'Herz', path: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' },
    { id: 'euro', name: 'Spende', path: 'M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'globe', name: 'Webseite', path: 'M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418' },
    { id: 'cloud', name: 'Cloud', path: 'M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z' },
    { id: 'link', name: 'Link', path: 'M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244' },
    { id: 'pin', name: 'Ort', path: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z' },
    { id: 'home', name: 'Start', path: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25' },
    { id: 'folder', name: 'Ordner', path: 'M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z' },
    { id: 'video', name: 'Video', path: 'M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z' },
    { id: 'info', name: 'Info', path: 'M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z' },
    { id: 'star', name: 'Stern', path: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.32.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
    { id: 'image', name: 'Bild', path: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z' },
];

const ICONS_BRAND = [
    { id: 'whatsapp', name: 'WhatsApp', color: '#25D366', label: 'Wa' },
    { id: 'telegram', name: 'Telegram', color: '#26A5E4', label: 'Tg' },
    { id: 'signal', name: 'Signal', color: '#3A76F0', label: 'Sg' },
    { id: 'threema', name: 'Threema', color: '#3FE669', label: 'Th', text: '#000' },
    { id: 'discord', name: 'Discord', color: '#5865F2', label: 'Dc' },
    { id: 'mastodon', name: 'Mastodon', color: '#6364FF', label: 'M' },
    { id: 'bluesky', name: 'Bluesky', color: '#1185FE', label: 'Bs' },
    { id: 'instagram', name: 'Instagram', color: '#E4405F', label: 'Ig' },
    { id: 'facebook', name: 'Facebook', color: '#0866FF', label: 'f' },
    { id: 'x', name: 'X (Twitter)', color: '#000000', label: 'X' },
    { id: 'youtube', name: 'YouTube', color: '#FF0000', label: 'YT' },
    { id: 'tiktok', name: 'TikTok', color: '#000000', label: 'Tk' },
    { id: 'linkedin', name: 'LinkedIn', color: '#0A66C2', label: 'in' },
    { id: 'github', name: 'GitHub', color: '#181717', label: 'Gh' },
    { id: 'spotify', name: 'Spotify', color: '#1DB954', label: 'Sp' },
];

const ALL_ICONS = [
    ...ICONS_GENERIC.map(i => ({ ...i, type: 'generic' })),
    ...ICONS_BRAND.map(i => ({ ...i, type: 'brand' })),
];

// Render an icon as inline SVG string (with given color for generics)
function renderIcon(icon, primaryColor) {
    if (icon.type === 'brand') {
        const text = icon.text || '#fff';
        return `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="5" fill="${icon.color}"/><text x="12" y="16.5" fill="${text}" font-family="Inter, system-ui, -apple-system, Arial, sans-serif" font-weight="600" font-size="${icon.label.length > 2 ? 8 : icon.label.length > 1 ? 10 : 13}" text-anchor="middle">${escapeHTML(icon.label)}</text></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="${primaryColor || 'currentColor'}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="${icon.path}"/></svg>`;
}

function findIcon(id) {
    return ALL_ICONS.find(i => i.id === id);
}

function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function escapeAttr(s) { return escapeHTML(s); }

// ============================================================
// STATE
// ============================================================
const state = {
    party: 'neutral',
    primaryColor: '#1a1a1a',
    title: 'Ortsgruppe XY',
    subtitle: '',
    logoDataURL: null,        // optional uploaded logo (data URL)
    logoMime: null,
    logoExt: null,
    links: [
        { label: 'WhatsApp-Gruppe', url: 'https://chat.whatsapp.com/', icon: 'whatsapp' },
        { label: 'Kalender', url: '', icon: 'calendar' },
        { label: 'Cloud', url: '', icon: 'cloud' },
        { label: 'Webseite', url: '', icon: 'globe' },
    ],
    enableForm: true,
    treasurerEmail: '',
    mailSubject: 'Kostenerstattung – Antrag',
    requireOriginal: false,
    officeAddress: '',
    extraUploads: false,
    extraUploadsHint: 'z. B. Foto vom Plakat, Flyer oder der Veranstaltung',
};

// ============================================================
// CONFIG-UI BINDINGS
// ============================================================
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

function initPartyDropdown() {
    const sel = $('#party');
    PARTIES.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        sel.appendChild(opt);
    });
    sel.value = state.party;
}

function applyPartyPreset(id) {
    const p = PARTIES.find(x => x.id === id);
    if (!p) return;
    state.primaryColor = p.color;
    $('#primaryColor').value = p.color;
    $('#primaryColorHex').value = p.color;
}

function renderLinksList() {
    const wrap = $('#linksList');
    wrap.innerHTML = '';
    state.links.forEach((link, i) => {
        const row = document.createElement('div');
        row.className = 'link-row';

        const iconBtn = document.createElement('button');
        iconBtn.type = 'button';
        iconBtn.className = 'icon-btn';
        iconBtn.title = 'Icon wählen';
        const icon = findIcon(link.icon);
        if (icon) {
            iconBtn.innerHTML = renderIcon(icon, state.primaryColor);
        } else {
            iconBtn.innerHTML = '<span class="placeholder">Icon<br>wählen</span>';
        }
        iconBtn.addEventListener('click', () => openIconPicker(i));
        row.appendChild(iconBtn);

        const fields = document.createElement('div');
        fields.className = 'link-fields';
        const labelInput = document.createElement('input');
        labelInput.type = 'text';
        labelInput.className = 'label';
        labelInput.placeholder = 'Bezeichnung';
        labelInput.value = link.label;
        labelInput.addEventListener('input', () => {
            state.links[i].label = labelInput.value;
            renderPreview();
        });
        const urlInput = document.createElement('input');
        urlInput.type = 'url';
        urlInput.className = 'url';
        urlInput.placeholder = 'https://…';
        urlInput.value = link.url;
        urlInput.addEventListener('input', () => {
            state.links[i].url = urlInput.value;
            renderPreview();
        });
        fields.append(labelInput, urlInput);
        row.appendChild(fields);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove';
        remove.innerHTML = '×';
        remove.title = 'Entfernen';
        remove.addEventListener('click', () => {
            state.links.splice(i, 1);
            renderLinksList();
            renderPreview();
        });
        row.appendChild(remove);

        wrap.appendChild(row);
    });
}

let pickerTargetIndex = -1;
function openIconPicker(linkIndex) {
    pickerTargetIndex = linkIndex;
    const dlg = $('#iconPicker');
    renderIconGrid('');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    $('#iconSearch').value = '';
    setTimeout(() => $('#iconSearch').focus(), 50);
}

function renderIconGrid(query) {
    const grid = $('#iconGrid');
    grid.innerHTML = '';
    const q = query.trim().toLowerCase();

    const sections = [
        { title: 'Generisch', items: ICONS_GENERIC.map(i => ({ ...i, type: 'generic' })) },
        { title: 'Marken', items: ICONS_BRAND.map(i => ({ ...i, type: 'brand' })) },
    ];

    sections.forEach(section => {
        const filtered = q
            ? section.items.filter(i => i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q))
            : section.items;
        if (filtered.length === 0) return;
        const head = document.createElement('div');
        head.className = 'picker-section';
        head.textContent = section.title;
        grid.appendChild(head);
        filtered.forEach(icon => {
            const tile = document.createElement('button');
            tile.type = 'button';
            tile.className = 'icon-tile';
            const r = document.createElement('div');
            r.className = 'icon-render' + (icon.type === 'brand' ? ' brand' : '');
            r.innerHTML = renderIcon(icon, '#1a1a1a');
            const label = document.createElement('div');
            label.className = 'label';
            label.textContent = icon.name;
            tile.append(r, label);
            tile.addEventListener('click', () => {
                if (pickerTargetIndex >= 0) {
                    state.links[pickerTargetIndex].icon = icon.id;
                    renderLinksList();
                    renderPreview();
                }
                $('#iconPicker').close();
            });
            grid.appendChild(tile);
        });
    });
}

function bindConfig() {
    initPartyDropdown();
    renderLinksList();

    $('#party').addEventListener('change', e => {
        state.party = e.target.value;
        applyPartyPreset(state.party);
        renderLinksList();
        renderPreview();
    });

    $('#primaryColor').addEventListener('input', e => {
        state.primaryColor = e.target.value;
        $('#primaryColorHex').value = state.primaryColor;
        renderLinksList();
        renderPreview();
    });
    $('#primaryColorHex').addEventListener('input', e => {
        const v = e.target.value.trim();
        if (/^#([0-9a-f]{6}|[0-9a-f]{3})$/i.test(v)) {
            state.primaryColor = v;
            $('#primaryColor').value = v;
            renderLinksList();
            renderPreview();
        }
    });

    $('#title').addEventListener('input', e => { state.title = e.target.value; renderPreview(); });
    $('#subtitle').addEventListener('input', e => { state.subtitle = e.target.value; renderPreview(); });

    $('#logoUpload').addEventListener('change', async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            state.logoDataURL = reader.result;
            state.logoMime = file.type;
            state.logoExt = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
            $('#logoThumb').style.backgroundImage = `url(${state.logoDataURL})`;
            $('#logoClear').hidden = false;
            renderPreview();
        };
        reader.readAsDataURL(file);
    });
    $('#logoClear').addEventListener('click', () => {
        state.logoDataURL = null;
        state.logoMime = null;
        state.logoExt = null;
        $('#logoThumb').style.backgroundImage = '';
        $('#logoUpload').value = '';
        $('#logoClear').hidden = true;
        renderPreview();
    });

    $('#addLink').addEventListener('click', () => {
        state.links.push({ label: 'Neuer Link', url: '', icon: 'link' });
        renderLinksList();
        renderPreview();
    });

    $('#enableForm').addEventListener('change', e => {
        state.enableForm = e.target.checked;
        $('#formFields').style.display = state.enableForm ? '' : 'none';
        renderPreview();
    });
    $('#treasurerEmail').addEventListener('input', e => { state.treasurerEmail = e.target.value; renderPreview(); });
    $('#mailSubject').addEventListener('input', e => { state.mailSubject = e.target.value; renderPreview(); });

    $('#requireOriginal').addEventListener('change', e => {
        state.requireOriginal = e.target.checked;
        $('#officeAddressWrap').hidden = !state.requireOriginal;
        renderPreview();
    });
    $('#officeAddress').addEventListener('input', e => { state.officeAddress = e.target.value; renderPreview(); });
    $('#extraUploads').addEventListener('change', e => {
        state.extraUploads = e.target.checked;
        $('#extraUploadsWrap').hidden = !state.extraUploads;
        renderPreview();
    });
    $('#extraUploadsHint').addEventListener('input', e => { state.extraUploadsHint = e.target.value; renderPreview(); });

    $('#pickerClose').addEventListener('click', () => $('#iconPicker').close());
    $('#iconSearch').addEventListener('input', e => renderIconGrid(e.target.value));
    $('#iconPicker').addEventListener('click', e => {
        if (e.target === $('#iconPicker')) $('#iconPicker').close();
    });

    $('#generate').addEventListener('click', generateZip);
}

// ============================================================
// PREVIEW
// ============================================================
function renderPreview() {
    const html = buildIndexHtml(state, { preview: true });
    const css = buildStylesCss(state);
    const js = buildScriptJs(state);
    const body = extractBody(html).replace(/<script\s+src="script\.js"[^>]*><\/script>/gi, '');
    // Set base href so the srcdoc iframe can resolve the local jspdf.umd.min.js
    const baseHref = window.location.href.split('?')[0].split('#')[0].replace(/\/[^\/]*$/, '/');
    const doc = `<!DOCTYPE html><html lang="de"><head><base href="${baseHref}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="jspdf.umd.min.js"><\/script><style>${css}</style></head><body>${body}<script>${js}<\/script></body></html>`;
    $('#preview').srcdoc = doc;
}

function extractBody(fullHtml) {
    const m = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    return m ? m[1] : fullHtml;
}

// ============================================================
// OUTPUT TEMPLATES
// ============================================================
function buildIndexHtml(s, opts) {
    opts = opts || {};
    const party = PARTIES.find(p => p.id === s.party) || PARTIES[0];
    const linksHtml = s.links.map(link => {
        const icon = findIcon(link.icon);
        const iconSvg = icon ? renderIcon(icon, s.primaryColor) : renderIcon(findIcon('link'), s.primaryColor);
        return `        <a class="tile" href="${escapeAttr(link.url || '#')}" target="_blank" rel="noopener">
          <span class="tile-icon">${iconSvg}</span>
          <span class="tile-label">${escapeHTML(link.label)}</span>
        </a>`;
    }).join('\n');

    const originalCallout = (s.requireOriginal && (s.officeAddress || '').trim()) ? `
        <div class="callout-original" role="note">
          <strong>Originalbelege erforderlich</strong><br>
          Die Belege müssen <b>zusätzlich postalisch</b> bei der Geschäftsstelle eingereicht werden:
          <pre>${escapeHTML(s.officeAddress)}</pre>
        </div>` : '';

    const extraUploadsSection = s.extraUploads ? `
        <fieldset>
          <legend>Optionale Anhänge</legend>
          <p class="hint">${escapeHTML(s.extraUploadsHint || '')}</p>
          <div class="extra-upload">
            <span class="extra-label">Anhang 1 <small>(optional)</small></span>
            <label class="file-label">
              <input type="file" name="extra-1" accept="image/*,application/pdf">
              📎 Datei wählen / Foto aufnehmen
            </label>
            <span class="file-name" data-extra-name="1"></span>
          </div>
          <div class="extra-upload">
            <span class="extra-label">Anhang 2 <small>(optional)</small></span>
            <label class="file-label">
              <input type="file" name="extra-2" accept="image/*,application/pdf">
              📎 Datei wählen / Foto aufnehmen
            </label>
            <span class="file-name" data-extra-name="2"></span>
          </div>
        </fieldset>` : '';

    const formSection = s.enableForm ? `
    <section class="form-section" id="abrechnung" hidden>
      <header class="form-header">
        <h2>Kosten abrechnen</h2>
        <p>Belege fotografieren, Daten ausfüllen, einreichen — die Mail an den Schatzmeister wird vorbereitet.</p>
      </header>
      ${originalCallout}

      <form id="reimbursement-form" novalidate>
        <fieldset>
          <legend>Antragsteller:in</legend>
          <div class="grid-2">
            <label><span>Vorname</span><input type="text" name="firstName" required autocomplete="given-name"></label>
            <label><span>Nachname</span><input type="text" name="lastName" required autocomplete="family-name"></label>
          </div>
          <label><span>E-Mail</span><input type="email" name="email" required autocomplete="email"></label>
          <label><span>Straße</span><input type="text" name="street" required autocomplete="address-line1"></label>
          <div class="grid-2">
            <label><span>Hausnummer</span><input type="text" name="houseNumber" required autocomplete="address-line2"></label>
            <label><span>PLZ</span><input type="text" name="zip" required autocomplete="postal-code" pattern="[0-9]{4,5}" inputmode="numeric"></label>
          </div>
          <label><span>Wohnort</span><input type="text" name="city" required autocomplete="address-level2"></label>
        </fieldset>

        <fieldset>
          <legend>Bankverbindung</legend>
          <label>
            <span>IBAN</span>
            <input type="text" name="iban" required autocomplete="off" placeholder="DE…">
            <span class="error" data-error-for="iban" hidden></span>
          </label>
          <div class="grid-2">
            <label><span>BIC <small>optional</small></span><input type="text" name="bic" autocomplete="off"></label>
            <label><span>Bank <small>optional</small></span><input type="text" name="bank" autocomplete="off"></label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Kostenpunkte</legend>
          <div id="cost-items"></div>
          <button type="button" class="ghost" id="add-cost">＋ Kostenpunkt hinzufügen</button>
        </fieldset>
        ${extraUploadsSection}

        <fieldset>
          <legend>Bestätigung</legend>
          <label><span>Ort</span><input type="text" name="place" required autocomplete="address-level2"></label>
          <label><span>Datum</span><input type="date" name="date" required></label>
        </fieldset>

        <fieldset>
          <legend>Unterschrift</legend>
          <div class="signature-pad" id="signature-pad">
            <canvas id="signature-canvas" aria-label="Unterschriftsfeld"></canvas>
            <span class="baseline"></span>
            <span class="placeholder">Hier mit Finger oder Maus unterschreiben</span>
          </div>
          <div class="signature-actions">
            <button type="button" id="signature-clear">Zurücksetzen</button>
            <span class="error" id="signature-error" hidden>Bitte unterschreiben Sie das Feld.</span>
          </div>
        </fieldset>

        <button type="submit" class="primary submit-btn">Abrechnung einreichen</button>
        <p class="hint" id="form-hint"></p>
      </form>
    </section>` : '';

    const logoSrc = s.logoDataURL ? (opts.preview ? s.logoDataURL : `logo.${s.logoExt}`) : null;
    const logoMarkup = logoSrc
        ? `<div class="brand-logo" style="background-image: url('${logoSrc}')"></div>`
        : `<div class="brand-logo brand-badge">${escapeHTML(party.initials)}</div>`;

    const formButton = s.enableForm
        ? `<button type="button" class="form-cta" id="form-toggle" aria-expanded="false" aria-controls="abrechnung">Kosten abrechnen ›</button>`
        : '';

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="${s.primaryColor}">
  <title>${escapeHTML(s.title || 'Homescreen')}</title>
  <link rel="manifest" href="manifest.json">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
  <link rel="icon" type="image/png" sizes="512x512" href="icon-512.png">
  <link rel="stylesheet" href="styles.css">
  <script src="jspdf.umd.min.js"></script>
</head>
<body>
  <header class="page-header">
    ${logoMarkup}
    <div class="header-text">
      <h1>${escapeHTML(s.title || '')}</h1>
      ${s.subtitle ? `<p>${escapeHTML(s.subtitle)}</p>` : ''}
    </div>
  </header>

  <nav class="view-toggle" aria-label="Ansicht wechseln">
    <button type="button" data-view="buttons" class="active">Beschriftet</button>
    <button type="button" data-view="icons">Icons</button>
  </nav>

  <main class="links" id="links-container">
${linksHtml}
  </main>

  ${formButton}
${formSection}

  <footer class="page-footer">
    <small>Auf den Startbildschirm hinzufügen ›  Browser-Menü &middot; „Zum Home-Bildschirm hinzufügen"</small>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;
}

function buildStylesCss(s) {
    const accent = s.primaryColor;
    return `:root {
  --accent: ${accent};
  --bg: #fafafa;
  --surface: #ffffff;
  --text: #1a1a1a;
  --muted: #666;
  --border: #e5e5e5;
  --radius: 14px;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
  padding-bottom: 3rem;
}
.page-header {
  background: var(--accent);
  color: #fff;
  padding: 1.5rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.brand-logo {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: rgba(255,255,255,0.18);
  flex-shrink: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.brand-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.02em;
  color: var(--accent);
  background: #fff;
}
.header-text h1 {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.header-text p {
  font-size: 0.85rem;
  opacity: 0.85;
  margin-top: 0.15rem;
}

.view-toggle {
  display: flex;
  gap: 0.4rem;
  padding: 1rem 1.25rem 0;
  justify-content: center;
}
.view-toggle button {
  flex: 1;
  max-width: 160px;
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  color: var(--muted);
  transition: all 0.15s ease;
}
.view-toggle button.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.links {
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.tile {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
  padding: 0.85rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  transition: all 0.15s ease;
  font-size: 1rem;
  font-weight: 500;
}
.tile:hover, .tile:active { border-color: var(--accent); transform: translateY(-1px); }
.tile-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tile-icon svg { width: 100%; height: 100%; }
.tile-label { flex: 1; }

/* Icons-only view */
body.view-icons .links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem 0.75rem;
  padding: 1.5rem 1rem;
}
body.view-icons .tile {
  flex-direction: column;
  background: transparent;
  border: none;
  padding: 0;
  text-align: center;
  font-size: 0.72rem;
  font-weight: 500;
  gap: 0.4rem;
  line-height: 1.15;
}
body.view-icons .tile-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 12px;
}
body.view-icons .tile-label {
  font-size: 0.72rem;
  color: var(--text);
  word-break: break-word;
}

.form-cta {
  display: block;
  width: calc(100% - 2.5rem);
  margin: 1.5rem 1.25rem 0;
  padding: 0.95rem 1rem;
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.15s ease;
}
.form-cta:hover { opacity: 0.92; }
.form-cta[aria-expanded="true"] { background: #555; }

.form-section {
  margin: 2rem 1.25rem 0;
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  scroll-margin-top: 1rem;
}
.form-header h2 {
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
}
.form-header p {
  font-size: 0.85rem;
  color: var(--muted);
  margin-bottom: 1.25rem;
}
.form-section fieldset {
  border: none;
  padding: 0;
  margin-bottom: 1.5rem;
}
.form-section legend {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 0.6rem;
}
.form-section label {
  display: block;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}
.form-section label > span {
  display: block;
  font-weight: 500;
  margin-bottom: 0.3rem;
  color: #2a2a2a;
}
.form-section input, .form-section textarea {
  width: 100%;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-family: inherit;
  font-size: 1rem;
  background: #fff;
  color: var(--text);
}
.form-section input:focus, .form-section textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.form-section .grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
}
.form-section .grid-3-1 {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 0.6rem;
}
.form-section textarea { resize: vertical; min-height: 60px; }
.form-section .error {
  display: block;
  color: #c0392b;
  font-size: 0.8rem;
  margin-top: 0.3rem;
}
.cost-item {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.85rem;
  margin-bottom: 0.6rem;
  background: #fafafa;
  position: relative;
}
.cost-item .remove {
  position: absolute;
  top: 0.4rem;
  right: 0.6rem;
  background: transparent;
  border: none;
  color: #aaa;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.25rem 0.4rem;
  line-height: 1;
}
.cost-item .remove:hover { color: #c0392b; }
.cost-item .file-row {
  font-size: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.cost-item .file-row .file-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.8rem;
  border: 1px dashed var(--border);
  border-radius: 8px;
  cursor: pointer;
  background: #fff;
  font-size: 0.85rem;
}
.cost-item .file-row .file-label:hover { border-color: var(--accent); border-style: solid; }
.cost-item .file-row input[type="file"] { display: none; }
.cost-item .file-name {
  font-size: 0.8rem;
  color: var(--muted);
  word-break: break-all;
}

.callout-original {
  background: #fffbe5;
  border: 1px solid #f0e5b0;
  color: #5a4f10;
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin-bottom: 1.5rem;
  font-size: 0.88rem;
  line-height: 1.5;
}
.callout-original strong { color: #1a1a1a; }
.callout-original pre {
  margin-top: 0.5rem;
  background: #fff;
  border: 1px solid #f0e5b0;
  border-radius: 6px;
  padding: 0.5rem 0.7rem;
  font-family: inherit;
  font-size: 0.88rem;
  white-space: pre-wrap;
  color: #1a1a1a;
}

.extra-upload {
  margin-bottom: 0.85rem;
  padding: 0.7rem 0.85rem;
  background: #fafafa;
  border: 1px solid var(--border);
  border-radius: 10px;
}
.extra-upload .extra-label {
  display: block;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.45rem;
  color: #2a2a2a;
}
.extra-upload .extra-label small {
  font-weight: 400;
  color: #888;
  margin-left: 0.25rem;
}
.extra-upload .file-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.8rem;
  border: 1px dashed var(--border);
  border-radius: 8px;
  cursor: pointer;
  background: #fff;
  font-size: 0.85rem;
}
.extra-upload .file-label:hover { border-color: var(--accent); border-style: solid; }
.extra-upload input[type="file"] { display: none; }
.extra-upload .file-name {
  display: block;
  margin-top: 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
  word-break: break-all;
}

.signature-pad {
  position: relative;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 10px;
  margin-bottom: 0.6rem;
  overflow: hidden;
}
.signature-pad canvas {
  display: block;
  width: 100%;
  height: 150px;
  cursor: crosshair;
  touch-action: none;
}
.signature-pad .baseline {
  position: absolute;
  bottom: 28px;
  left: 16px;
  right: 16px;
  border-bottom: 1px dashed #d8d8d8;
  pointer-events: none;
}
.signature-pad .placeholder {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.72rem;
  color: #b0b0b0;
  pointer-events: none;
  user-select: none;
}
.signature-pad.has-ink .placeholder { display: none; }

.signature-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
}
.signature-actions button {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.4rem 0.75rem;
  font-family: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  color: var(--muted);
  transition: all 0.15s ease;
}
.signature-actions button:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.signature-actions .error { margin: 0; }

button.primary {
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 0.95rem 1rem;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  width: 100%;
  transition: opacity 0.15s ease;
}
button.primary:hover { opacity: 0.9; }
button.ghost {
  background: transparent;
  color: var(--accent);
  border: 1px dashed var(--border);
  border-radius: 10px;
  padding: 0.6rem 1rem;
  font-family: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  width: 100%;
}
button.ghost:hover { border-color: var(--accent); border-style: solid; }
.hint {
  font-size: 0.85rem;
  color: var(--muted);
  margin-top: 0.6rem;
  text-align: center;
}
.page-footer {
  text-align: center;
  padding: 1.5rem 1.25rem 0;
  color: #aaa;
  font-size: 0.75rem;
}

@media (min-width: 480px) {
  body.view-icons .links { grid-template-columns: repeat(5, 1fr); }
}
`;
}

function buildScriptJs(s) {
    const treasurer = s.treasurerEmail || '';
    const subject = s.mailSubject || 'Kostenerstattung – Antrag';
    return `// Politischer Homescreen – generated
const TREASURER = ${JSON.stringify(treasurer)};
const SUBJECT = ${JSON.stringify(subject)};
const REQUIRE_ORIGINAL = ${JSON.stringify(!!s.requireOriginal)};
const OFFICE_ADDRESS = ${JSON.stringify(s.officeAddress || '')};
const HAS_EXTRAS = ${JSON.stringify(!!s.extraUploads)};

(function() {
  // ---- View toggle ----
  const buttons = document.querySelectorAll('.view-toggle button');
  const saved = localStorage.getItem('view') || 'buttons';
  setView(saved);
  buttons.forEach(b => b.addEventListener('click', () => {
    setView(b.dataset.view);
    try { localStorage.setItem('view', b.dataset.view); } catch (e) {}
  }));
  function setView(v) {
    document.body.classList.toggle('view-icons', v === 'icons');
    buttons.forEach(b => b.classList.toggle('active', b.dataset.view === v));
  }

  // ---- Form toggle ----
  const toggleBtn = document.getElementById('form-toggle');
  const formSection = document.getElementById('abrechnung');
  if (toggleBtn && formSection) {
    toggleBtn.addEventListener('click', () => {
      const willOpen = formSection.hidden;
      formSection.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      toggleBtn.textContent = willOpen ? 'Schließen ✕' : 'Kosten abrechnen ›';
      if (willOpen) {
        requestAnimationFrame(() => {
          initSignature();
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });
  }

  // ---- Form (only present when enabled) ----
  const form = document.getElementById('reimbursement-form');
  if (!form) return;

  // ---- Signature pad ----
  const sigPad = document.getElementById('signature-pad');
  const sigCanvas = document.getElementById('signature-canvas');
  const sigCtx = sigCanvas ? sigCanvas.getContext('2d') : null;
  const sigError = document.getElementById('signature-error');
  let sigHasInk = false;
  let sigInitialized = false;

  function initSignature() {
    if (sigInitialized || !sigCanvas || !sigCtx) return;
    if (sigCanvas.offsetWidth === 0) return; // not visible yet
    const dpr = window.devicePixelRatio || 1;
    const cssW = sigCanvas.offsetWidth;
    const cssH = sigCanvas.offsetHeight;
    sigCanvas.width = Math.round(cssW * dpr);
    sigCanvas.height = Math.round(cssH * dpr);
    sigCtx.scale(dpr, dpr);
    sigCtx.fillStyle = '#fff';
    sigCtx.fillRect(0, 0, cssW, cssH);
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
    sigCtx.lineWidth = 2;
    sigCtx.strokeStyle = '#1a1a1a';

    let drawing = false;
    let lastX = 0, lastY = 0;
    const point = e => {
      const r = sigCanvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    sigCanvas.addEventListener('pointerdown', e => {
      drawing = true;
      sigCanvas.setPointerCapture(e.pointerId);
      [lastX, lastY] = point(e);
      sigCtx.beginPath();
      sigCtx.arc(lastX, lastY, 1, 0, Math.PI * 2);
      sigCtx.fillStyle = '#1a1a1a';
      sigCtx.fill();
      sigHasInk = true;
      sigPad.classList.add('has-ink');
      if (sigError) sigError.hidden = true;
    });
    sigCanvas.addEventListener('pointermove', e => {
      if (!drawing) return;
      const [x, y] = point(e);
      sigCtx.beginPath();
      sigCtx.moveTo(lastX, lastY);
      sigCtx.lineTo(x, y);
      sigCtx.stroke();
      lastX = x; lastY = y;
    });
    const stop = e => {
      if (!drawing) return;
      drawing = false;
      try { sigCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    sigCanvas.addEventListener('pointerup', stop);
    sigCanvas.addEventListener('pointercancel', stop);
    sigCanvas.addEventListener('pointerleave', stop);

    sigInitialized = true;
  }

  function clearSignature() {
    if (!sigCanvas || !sigCtx) return;
    sigCtx.save();
    sigCtx.setTransform(1, 0, 0, 1, 0, 0);
    sigCtx.fillStyle = '#fff';
    sigCtx.fillRect(0, 0, sigCanvas.width, sigCanvas.height);
    sigCtx.restore();
    sigHasInk = false;
    sigPad.classList.remove('has-ink');
  }

  const sigClearBtn = document.getElementById('signature-clear');
  if (sigClearBtn) sigClearBtn.addEventListener('click', clearSignature);

  const costsWrap = document.getElementById('cost-items');
  let costCounter = 0;
  function addCost() {
    costCounter++;
    const id = 'cost-' + costCounter;
    const item = document.createElement('div');
    item.className = 'cost-item';
    item.dataset.id = id;
    item.innerHTML = \`
      <button type="button" class="remove" aria-label="Kostenpunkt entfernen">×</button>
      <label><span>Titel / Anlass / Verwendungszweck</span><textarea name="cost-description" rows="2" required placeholder="z. B. Plakatdruck Wahlkampf, Bahnticket zur Klausur, …"></textarea></label>
      <label><span>Betrag (€)</span><input type="number" name="cost-amount" min="0" step="0.01" required inputmode="decimal"></label>
      <div class="file-row">
        <span style="font-weight: 500; font-size: 0.9rem;">Beleg-Foto</span>
        <label class="file-label">
          <input type="file" name="cost-receipt" accept="image/*" capture="environment" required>
          📎 Foto wählen / aufnehmen
        </label>
        <span class="file-name"></span>
      </div>
    \`;
    item.querySelector('.remove').addEventListener('click', () => {
      if (costsWrap.children.length > 1) item.remove();
    });
    const fileInput = item.querySelector('input[type="file"]');
    const fileName = item.querySelector('.file-name');
    fileInput.addEventListener('change', () => {
      fileName.textContent = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';
    });
    costsWrap.appendChild(item);
  }
  addCost();
  document.getElementById('add-cost').addEventListener('click', addCost);

  // Extra uploads — show filename on selection
  if (HAS_EXTRAS) {
    document.querySelectorAll('.extra-upload input[type="file"]').forEach(inp => {
      const nameEl = inp.closest('.extra-upload').querySelector('.file-name');
      inp.addEventListener('change', () => {
        nameEl.textContent = inp.files && inp.files[0] ? inp.files[0].name : '';
      });
    });
  }

  // ---- IBAN (Mod-97) ----
  function ibanValid(raw) {
    const s = (raw || '').replace(/\\s+/g, '').toUpperCase();
    if (!/^[A-Z]{2}\\d{2}[A-Z0-9]+$/.test(s)) return false;
    if (s.length < 15 || s.length > 34) return false;
    const rearranged = s.slice(4) + s.slice(0, 4);
    const numeric = rearranged.replace(/[A-Z]/g, c => (c.charCodeAt(0) - 55).toString());
    let rem = '';
    for (const ch of numeric) {
      rem += ch;
      if (rem.length > 12) rem = String(parseInt(rem, 10) % 97);
    }
    return parseInt(rem, 10) % 97 === 1;
  }

  // ---- Date default ----
  const dateInput = form.querySelector('input[name="date"]');
  if (dateInput && !dateInput.value) {
    const t = new Date();
    const pad2 = n => String(n).padStart(2, '0');
    dateInput.value = t.getFullYear() + '-' + pad2(t.getMonth() + 1) + '-' + pad2(t.getDate());
  }

  // ---- Helpers ----
  function readAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }
  function loadImg(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }
  function triggerDownload(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 8000);
  }
  function csvEscape(s) {
    const str = String(s == null ? '' : s);
    if (/[";\\n\\r]/.test(str)) return '"' + str.replace(/"/g, '""') + '"';
    return str;
  }
  function hexToRgb(hex) {
    const s = (hex || '#000').replace('#', '');
    const e = s.length === 3 ? s.split('').map(c => c + c).join('') : s;
    return {
      r: parseInt(e.slice(0, 2), 16) || 0,
      g: parseInt(e.slice(2, 4), 16) || 0,
      b: parseInt(e.slice(4, 6), 16) || 0,
    };
  }
  function decodeHtml(s) {
    const t = document.createElement('textarea');
    t.innerHTML = s; return t.value;
  }

  function buildCsv(d) {
    const headers = ['Datum','Vorname','Nachname','Email','Strasse','Hausnummer','PLZ','Wohnort','IBAN','BIC','Bank','Position','Beschreibung','Betrag','Beleg-Datei'];
    const rows = [headers.map(csvEscape).join(';')];
    d.items.forEach(it => {
      rows.push([
        d.dateISO, d.firstName, d.lastName, d.email,
        d.street, d.houseNumber, d.zip, d.city,
        d.iban, d.bic, d.bank,
        it.i, it.description,
        it.amount.toFixed(2).replace('.', ','),
        it.fileName,
      ].map(csvEscape).join(';'));
    });
    rows.push(['','','','','','','','','','','','','GESAMT', d.total.toFixed(2).replace('.', ','), ''].map(csvEscape).join(';'));
    const csv = '\\ufeff' + rows.join('\\r\\n');
    return new Blob([csv], { type: 'text/csv;charset=utf-8' });
  }

  function buildMailBody(d) {
    const eur = d.formatEUR;
    const csvHeader = 'Datum;Vorname;Nachname;Email;Strasse;Hausnummer;PLZ;Wohnort;IBAN;BIC;Bank;Position;Beschreibung;Betrag';
    const csvRows = d.items.map(it => [
      d.dateISO,
      csvEscape(d.firstName), csvEscape(d.lastName), csvEscape(d.email),
      csvEscape(d.street || ''), csvEscape(d.houseNumber || ''), csvEscape(d.zip), csvEscape(d.city),
      csvEscape(d.iban), csvEscape(d.bic), csvEscape(d.bank),
      it.i, csvEscape(it.description),
      it.amount.toFixed(2).replace('.', ','),
    ].join(';'));
    const lines = [
      'Hallo,',
      '',
      'anbei meine Kostenabrechnung im Format ' + (d.formTitle || 'Abrechnung') + '.',
      'Im Anhang: ' + d.pdfName + ' (gerendertes Formular inkl. Belege) und ' + d.csvName + ' (Import in Excel/Buchhaltung).',
      '',
      '— ANTRAGSTELLER:IN —',
      'Datum:   ' + d.dateLocal + ', ' + d.place,
      'Name:    ' + d.firstName + ' ' + d.lastName,
      'Anschrift: ' + d.streetFull + ', ' + d.zip + ' ' + d.city,
      'E-Mail:  ' + d.email,
      'IBAN:    ' + d.iban,
    ];
    if (d.bic) lines.push('BIC:     ' + d.bic);
    if (d.bank) lines.push('Bank:    ' + d.bank);
    lines.push('');
    lines.push('— KOSTENPUNKTE —');
    d.items.forEach(it => {
      lines.push(it.i + '. ' + it.description.replace(/\\s*\\n\\s*/g, ' / '));
      lines.push('   Betrag: ' + eur(it.amount));
      lines.push('   Beleg:  ' + it.fileName);
    });
    lines.push('');
    lines.push('— GESAMT —');
    lines.push(eur(d.total));
    if (d.extras && d.extras.length) {
      lines.push('');
      lines.push('— OPTIONALE ANHÄNGE —');
      d.extras.forEach((ex, i) => lines.push((i + 1) + '. ' + ex.fileName));
    }
    if (d.requireOriginal) {
      lines.push('');
      lines.push('— ORIGINALBELEGE —');
      lines.push('Werden zusätzlich postalisch eingereicht an:');
      (d.officeAddress || '').split(/\\r?\\n/).forEach(l => lines.push('   ' + l));
    }
    lines.push('');
    lines.push('— DATEN (CSV; Semikolon-getrennt; Excel-/Buchhaltungs-Import) —');
    lines.push(csvHeader);
    csvRows.forEach(r => lines.push(r));
    lines.push(';;;;;;;;;;;;GESAMT;' + d.total.toFixed(2).replace('.', ','));
    lines.push('');
    lines.push('Viele Grüße');
    lines.push(d.firstName + ' ' + d.lastName);
    return lines.join('\\n');
  }

  // ----------------------------------------------------------
  // HTML-Mail-Entwurf als 3. Fallback: Datei wird heruntergeladen,
  // Doppelklick öffnet sie im Browser. Dort gibt's einen großen
  // mailto-Button (frische User-Aktivierung) und den Mail-Inhalt
  // zum Kopieren. Funktioniert auch, wenn der Mac keinen
  // Standard-Mailclient hat.
  // ----------------------------------------------------------
  function htmlEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  function buildEmailDraftHtml(d) {
    const mailto = 'mailto:' + encodeURIComponent(d.to) +
      '?subject=' + encodeURIComponent(d.subject) +
      '&body=' + encodeURIComponent(d.body);
    return new Blob([
      '<!DOCTYPE html>',
      '<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>Mail-Entwurf — Kostenerstattung</title>',
      '<style>',
      ':root{--accent:' + (d.accent || '#1a1a1a') + '}',
      '*{margin:0;padding:0;box-sizing:border-box}',
      'body{font-family:-apple-system,BlinkMacSystemFont,"Inter",sans-serif;background:#f0f0f0;color:#1a1a1a;padding:1.5rem;-webkit-font-smoothing:antialiased;line-height:1.5}',
      '.wrap{max-width:720px;margin:0 auto;background:#fff;border-radius:14px;border:1px solid #e0e0e0;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.04)}',
      '.head{background:var(--accent);color:#fff;padding:1.4rem 1.6rem}',
      '.head h1{font-size:1.15rem;font-weight:600;margin-bottom:0.25rem}',
      '.head p{font-size:0.85rem;opacity:0.9}',
      '.meta{padding:1rem 1.6rem;background:#fafafa;border-bottom:1px solid #eee;font-size:0.9rem}',
      '.meta div{padding:0.2rem 0;display:flex;gap:0.75rem}',
      '.meta b{min-width:70px;color:#777;font-weight:500}',
      '.meta span{flex:1;word-break:break-word}',
      '.cta{padding:1.5rem 1.6rem;text-align:center;border-bottom:1px solid #eee}',
      '.btn{display:inline-block;background:var(--accent);color:#fff;padding:0.95rem 1.6rem;border-radius:10px;text-decoration:none;font-weight:500;font-size:1rem;border:none;cursor:pointer;font-family:inherit;transition:opacity 0.15s}',
      '.btn:hover{opacity:0.9}',
      '.body{padding:1.5rem 1.6rem;font-size:0.9rem}',
      '.body h2{font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#888;margin-bottom:0.6rem}',
      '.body pre{white-space:pre-wrap;word-wrap:break-word;font-family:"SF Mono",Menlo,Consolas,monospace;font-size:0.82rem;background:#fafafa;padding:1rem;border-radius:8px;border:1px solid #eee;max-height:380px;overflow:auto;line-height:1.55}',
      '.copy{margin-top:0.7rem;display:inline-flex;align-items:center;gap:0.4rem;font-size:0.85rem;color:#555;cursor:pointer;background:#fff;border:1px solid #ddd;padding:0.5rem 0.9rem;border-radius:8px;font-family:inherit;transition:all 0.15s}',
      '.copy:hover{border-color:var(--accent);color:var(--accent)}',
      '.note{padding:1rem 1.6rem;font-size:0.85rem;color:#5a4f10;background:#fffbe5;border-top:1px solid #f0e5b0}',
      '.note b{color:#1a1a1a}',
      '</style></head><body>',
      '<div class="wrap">',
      '<header class="head"><h1>Mail-Entwurf zur Kostenerstattung</h1><p>Klick den Button — der öffnet einen Mail-Entwurf in deiner Mail-App.</p></header>',
      '<div class="meta">',
      '<div><b>An:</b><span>' + htmlEsc(d.to) + '</span></div>',
      '<div><b>Betreff:</b><span>' + htmlEsc(d.subject) + '</span></div>',
      '</div>',
      '<div class="cta"><a href="' + htmlEsc(mailto) + '" class="btn">→ Mail-Entwurf öffnen</a></div>',
      '<div class="body"><h2>Mail-Inhalt</h2>',
      '<pre id="bodytext">' + htmlEsc(d.body) + '</pre>',
      '<button class="copy" onclick="navigator.clipboard.writeText(document.getElementById(\\'bodytext\\').textContent).then(function(){var b=event.target;b.textContent=\\'\\u2713 kopiert\\';setTimeout(function(){b.textContent=\\'Inhalt kopieren\\'},2000)})">Inhalt kopieren</button>',
      '</div>',
      '<div class="note"><b>Anhänge nicht vergessen:</b> Bitte <b>' + htmlEsc(d.pdfName) + '</b> und <b>' + htmlEsc(d.csvName) + '</b> aus deinem Downloads-Ordner an die Mail anhängen.</div>',
      '</div></body></html>',
    ], { type: 'text/html;charset=utf-8' });
  }

  // ----------------------------------------------------------
  // PDF im Format des Linke-Vorlagenformulars („Abrechnung —
  // Erstattung von verauslagten Kosten") - ohne Logo, mit
  // konfigurierbarem Titel oben rechts.
  // ----------------------------------------------------------
  async function ensureJspdf() {
    if (window.jspdf && window.jspdf.jsPDF) return;
    for (let i = 0; i < 50; i++) {
      await new Promise(r => setTimeout(r, 100));
      if (window.jspdf && window.jspdf.jsPDF) return;
    }
    throw new Error('PDF-Bibliothek (jspdf.umd.min.js) konnte nicht geladen werden. Bitte sicherstellen, dass die Datei neben index.html liegt.');
  }

  async function buildPdf(d) {
    await ensureJspdf();
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = 210, pageH = 297, margin = 16;
    const contentW = pageW - 2 * margin;

    doc.setTextColor(20, 20, 20);
    doc.setLineWidth(0.3);
    doc.setDrawColor(60, 60, 60);

    // --- Title block ---
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('Abrechnung', margin, 22);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('- Erstattung von verauslagten Kosten', margin, 28);

    // Right title with underline
    if (d.title) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      const tx = pageW - margin;
      doc.text(d.title, tx, 24, { align: 'right' });
      doc.setLineWidth(0.3);
      doc.setDrawColor(120);
      doc.line(tx - 70, 26, tx, 26);
    }

    // --- Applicant fields with underlines (label below line) ---
    let y = 46;
    const drawField = (label, value, x, w) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(20);
      doc.text(value || '', x + 1, y - 1.2);
      doc.setLineWidth(0.3);
      doc.setDrawColor(120);
      doc.line(x, y, x + w, y);
      doc.setFontSize(8);
      doc.setTextColor(110);
      doc.text(label, x + 1, y + 3.5);
      doc.setTextColor(20);
    };

    drawField('Name, Vorname', (d.lastName + ', ' + d.firstName).trim(), margin, contentW);
    y += 11;
    drawField('Straße, Haus-Nr.', d.streetFull, margin, contentW);
    y += 11;
    const plzW = 30;
    const cityX = margin + plzW + 6;
    const cityW = contentW - plzW - 6;
    drawField('PLZ', d.zip, margin, plzW);
    drawField('Wohnort', d.city, cityX, cityW);
    y += 14;

    // --- Cost table ---
    const colPosW = 14;
    const colAmountW = 28;
    const colDescW = contentW - colPosW - colAmountW;
    const colPosX = margin;
    const colDescX = margin + colPosW;
    const colAmountX = margin + colPosW + colDescW;
    const headerRowH = 8;
    const drawCellBorders = (rowY, rowH) => {
      doc.setLineWidth(0.3);
      doc.setDrawColor(60);
      doc.rect(colPosX, rowY, colPosW, rowH);
      doc.rect(colDescX, rowY, colDescW, rowH);
      doc.rect(colAmountX, rowY, colAmountW, rowH);
    };
    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    drawCellBorders(y, headerRowH);
    doc.text('Pos.', colPosX + 2, y + 5.5);
    doc.text('Titel/Anlass/Verwendungszweck', colDescX + 2, y + 5.2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text('(Belege beifügen!)', colDescX + 70, y + 5.2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('EUR', colAmountX + colAmountW - 2, y + 5.5, { align: 'right' });
    y += headerRowH;

    // Rows
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    d.items.forEach(it => {
      const lines = doc.splitTextToSize((it.description || '').replace(/\\s*\\n\\s*/g, ' · '), colDescW - 4);
      const dynRowH = Math.max(headerRowH, 4 + lines.length * 4.6);
      if (y + dynRowH > pageH - 95) {
        doc.addPage();
        y = margin;
      }
      drawCellBorders(y, dynRowH);
      doc.text(String(it.i), colPosX + 2, y + 5.5);
      doc.text(lines, colDescX + 2, y + 5.5);
      doc.text(d.formatEUR(it.amount), colAmountX + colAmountW - 2, y + 5.5, { align: 'right' });
      y += dynRowH;
    });

    // Total row
    drawCellBorders(y, headerRowH);
    doc.setFont('helvetica', 'bold');
    doc.text('Gesamtsumme:', colDescX + 2, y + 5.5);
    doc.text(d.formatEUR(d.total), colAmountX + colAmountW - 2, y + 5.5, { align: 'right' });
    y += headerRowH + 10;

    // --- Confirmation block ---
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(20);
    doc.text('Ich versichere die Richtigkeit vorstehender Angaben:', margin, y);
    y += 12;

    const halfGap = 8;
    const halfW = (contentW - halfGap) / 2;
    const ortX = margin;
    const sigX = margin + halfW + halfGap;

    // Ort/Datum value above line
    doc.setFontSize(11);
    doc.setTextColor(20);
    doc.text(d.place + ', ' + d.dateLocal, ortX + 1, y - 1.2);
    doc.setLineWidth(0.3); doc.setDrawColor(120);
    doc.line(ortX, y, ortX + halfW, y);

    // Signature image above line (right)
    if (d.sigDataURL) {
      try {
        const sigH = 11;
        const sigW = 50;
        doc.addImage(d.sigDataURL, 'PNG', sigX + 1, y - sigH - 0.5, sigW, sigH);
      } catch (e) {}
    }
    doc.line(sigX, y, sigX + halfW, y);
    doc.setFontSize(8);
    doc.setTextColor(110);
    doc.text('Ort/Datum', ortX + 1, y + 3.5);
    doc.text('Unterschrift', sigX + 1, y + 3.5);
    doc.setTextColor(20);
    y += 12;

    // --- Bank line ---
    doc.setFontSize(10);
    // Filled checkbox indicating selection
    doc.setFillColor(60); doc.setDrawColor(60); doc.setLineWidth(0.3);
    doc.rect(margin, y - 3, 2.6, 2.6, 'FD');
    doc.text('Betrag überweisen:', margin + 5, y);
    doc.text('IBAN:', margin + 50, y);
    const ibanLineX = margin + 60;
    const ibanLineEnd = ibanLineX + 60;
    doc.setFontSize(11);
    doc.text(d.iban || '', ibanLineX + 1, y - 1.2);
    doc.setLineWidth(0.3); doc.setDrawColor(120);
    doc.line(ibanLineX, y, ibanLineEnd, y);
    doc.setFontSize(10);
    doc.text('BIC:', ibanLineEnd + 4, y);
    const bicLineX = ibanLineEnd + 12;
    doc.setFontSize(11);
    doc.text(d.bic || '', bicLineX + 1, y - 1.2);
    doc.line(bicLineX, y, pageW - margin, y);
    y += 8;

    doc.setFontSize(10);
    doc.text('Bank:', margin + 50, y);
    doc.setFontSize(11);
    const bankLineX = margin + 60;
    doc.text(d.bank || '', bankLineX + 1, y - 1.2);
    doc.line(bankLineX, y, bankLineX + 80, y);
    y += 18;

    // --- Heavy separator ---
    doc.setLineWidth(1.0); doc.setDrawColor(40);
    doc.line(margin, y, pageW - margin, y);
    y += 12;

    // --- Treasurer block (left empty for them to sign) ---
    doc.setLineWidth(0.3); doc.setDrawColor(120);
    doc.setFontSize(10);
    doc.text('geprüft:', margin, y);
    doc.line(margin + 18, y, margin + halfW, y);
    doc.text('zur Zahlung angewiesen:', sigX, y);
    const sigLineX2 = sigX + 50;
    doc.line(sigLineX2, y, sigX + halfW, y);
    doc.setFontSize(7.5);
    doc.setTextColor(110);
    doc.text('Unterschrift Schatzmeister:in / Vorstand', margin + 18, y + 3.6);
    doc.text('Datum, Unterschrift Schatzmeister:in', sigLineX2, y + 3.6);
    doc.setTextColor(20);

    // --- Receipt pages ---
    for (const it of d.items) {
      if (!it.dataURL) continue;
      doc.addPage();
      doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
      const firstLine = (it.description || '').split('\\n')[0] || '';
      doc.text('Beleg ' + it.i + ': ' + firstLine, margin, margin);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
      doc.setTextColor(120);
      doc.text(d.formatEUR(it.amount), margin, margin + 5);
      doc.setTextColor(20);
      try {
        const img = await loadImg(it.dataURL);
        const imgY = margin + 12;
        const maxW = contentW;
        const maxH = pageH - imgY - margin;
        const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
        const w = img.naturalWidth * ratio;
        const h = img.naturalHeight * ratio;
        let type = 'JPEG';
        if (it.fileType.indexOf('png') >= 0) type = 'PNG';
        else if (it.fileType.indexOf('webp') >= 0) type = 'WEBP';
        doc.addImage(it.dataURL, type, margin + (maxW - w) / 2, imgY, w, h);
      } catch (e) {
        doc.setTextColor(180, 60, 60);
        doc.text('Beleg konnte nicht eingebettet werden.', margin, margin + 20);
        doc.setTextColor(20);
      }
    }

    // --- Extra attachment pages (Output-Belege) ---
    if (d.extras && d.extras.length) {
      for (let i = 0; i < d.extras.length; i++) {
        const ex = d.extras[i];
        doc.addPage();
        doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
        doc.text('Optionaler Anhang ' + (i + 1), margin, margin);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
        doc.setTextColor(120);
        doc.text(ex.fileName, margin, margin + 5);
        doc.setTextColor(20);
        if (ex.fileType.indexOf('image') === 0 || /\\.(png|jpe?g|gif|webp)$/i.test(ex.fileName)) {
          try {
            const img = await loadImg(ex.dataURL);
            const imgY = margin + 12;
            const maxW = contentW;
            const maxH = pageH - imgY - margin;
            const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
            const w = img.naturalWidth * ratio;
            const h = img.naturalHeight * ratio;
            let type = 'JPEG';
            if (ex.fileType.indexOf('png') >= 0) type = 'PNG';
            else if (ex.fileType.indexOf('webp') >= 0) type = 'WEBP';
            doc.addImage(ex.dataURL, type, margin + (maxW - w) / 2, imgY, w, h);
          } catch (e) {
            doc.setTextColor(180, 60, 60);
            doc.text('Anhang konnte nicht eingebettet werden.', margin, margin + 20);
            doc.setTextColor(20);
          }
        } else {
          doc.setFontSize(10);
          doc.setTextColor(80);
          doc.text('PDF-Anhang separat beigefügt: ' + ex.fileName, margin, margin + 20);
          doc.setTextColor(20);
        }
      }
    }

    return doc.output('blob');
  }

  // ---- Submit ----
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const hint = document.getElementById('form-hint');
    hint.textContent = '';
    hint.style.color = '';

    if (!form.checkValidity()) { form.reportValidity(); return; }

    const ibanInput = form.querySelector('input[name="iban"]');
    const ibanError = form.querySelector('[data-error-for="iban"]');
    if (!ibanValid(ibanInput.value)) {
      ibanError.textContent = 'IBAN sieht ungültig aus. Bitte prüfen.';
      ibanError.hidden = false;
      ibanInput.focus();
      return;
    }
    ibanError.hidden = true;

    if (!sigHasInk) {
      if (sigError) sigError.hidden = false;
      sigCanvas.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Lade Belege…';

    try {
      const fd = new FormData(form);
      const get = k => (fd.get(k) || '').toString().trim();
      const firstName = get('firstName');
      const lastName = get('lastName');
      const email = get('email');
      const street = get('street');
      const houseNumber = get('houseNumber');
      const streetFull = (street + ' ' + houseNumber).trim();
      const zip = get('zip');
      const city = get('city');
      const place = get('place');
      const iban = get('iban').toUpperCase().replace(/\\s+/g, '').replace(/(.{4})/g, '$1 ').trim();
      const bic = get('bic').toUpperCase();
      const bank = get('bank');
      const fullName = (firstName + ' ' + lastName).trim();

      // Date
      const dateValue = get('date');
      let dateISO, dateLocal;
      if (/^\\d{4}-\\d{2}-\\d{2}$/.test(dateValue)) {
        dateISO = dateValue;
        const parts = dateValue.split('-');
        dateLocal = parts[2] + '.' + parts[1] + '.' + parts[0];
      } else {
        const t = new Date();
        const pad = n => String(n).padStart(2, '0');
        dateISO = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
        dateLocal = t.toLocaleDateString('de-DE');
      }

      const itemsRaw = Array.from(costsWrap.querySelectorAll('.cost-item'));
      const items = await Promise.all(itemsRaw.map(async (el, i) => {
        const description = el.querySelector('textarea[name="cost-description"]').value.trim();
        const amount = parseFloat(el.querySelector('input[name="cost-amount"]').value) || 0;
        const file = el.querySelector('input[name="cost-receipt"]').files[0] || null;
        let dataURL = null, fileType = '', fileName = '';
        if (file) {
          dataURL = await readAsDataURL(file);
          fileType = file.type || '';
          fileName = file.name;
        }
        return { i: i + 1, description, amount, fileName, dataURL, fileType };
      }));
      const total = items.reduce((s, it) => s + it.amount, 0);

      // Optional extra uploads (Output-Belege)
      const extras = [];
      if (HAS_EXTRAS) {
        for (const sel of ['input[name="extra-1"]', 'input[name="extra-2"]']) {
          const inp = document.querySelector(sel);
          const f = inp && inp.files && inp.files[0];
          if (f) {
            const dataURL = await readAsDataURL(f);
            extras.push({ fileName: f.name, fileType: f.type || '', dataURL, label: 'Anhang ' + (extras.length + 1) });
          }
        }
      }
      const formatEUR = v => v.toFixed(2).replace('.', ',') + ' \\u20AC';

      const safeNamePart = fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'antrag';
      const pdfName = 'kostenerstattung-' + safeNamePart + '-' + dateISO + '.pdf';
      const csvName = 'kostenerstattung-' + safeNamePart + '-' + dateISO + '.csv';

      const sigDataURL = sigCanvas.toDataURL('image/png');

      const headerH1 = document.querySelector('.header-text h1');
      const formTitle = headerH1 ? headerH1.textContent.trim() : '';

      submitBtn.textContent = 'Erzeuge PDF…';
      const pdfBlob = await buildPdf({
        title: formTitle,
        dateLocal, place,
        firstName, lastName, fullName, email,
        streetFull, zip, city,
        iban, bic, bank,
        items, total, formatEUR, sigDataURL,
        requireOriginal: REQUIRE_ORIGINAL, officeAddress: OFFICE_ADDRESS,
        extras,
      });

      submitBtn.textContent = 'Erzeuge CSV…';
      const csvBlob = buildCsv({
        dateISO, firstName, lastName, email,
        street, houseNumber, zip, city,
        iban, bic, bank,
        items, total,
      });

      const pdfFile = new File([pdfBlob], pdfName, { type: 'application/pdf' });
      const csvFile = new File([csvBlob], csvName, { type: 'text/csv' });

      const draftName = 'mailentwurf-' + safeNamePart + '-' + dateISO + '.html';

      const body = buildMailBody({
        formTitle,
        dateISO, dateLocal, place,
        firstName, lastName, email,
        streetFull, zip, city, iban, bic, bank,
        items, total, formatEUR, pdfName, csvName,
        requireOriginal: REQUIRE_ORIGINAL, officeAddress: OFFICE_ADDRESS,
        extras,
      });
      const subject = SUBJECT + ' – ' + fullName;

      submitBtn.textContent = 'Sende…';
      const shareFiles = [pdfFile, csvFile];
      if (TREASURER && navigator.canShare && navigator.canShare({ files: shareFiles })) {
        try {
          await navigator.share({ title: subject, text: body, files: shareFiles });
          hint.style.color = '#1a1a1a';
          hint.textContent = '✓ Geteilt. Falls keine Mail-App in der Auswahl war, kannst du die Dateien stattdessen herunterladen.';
          submitBtn.textContent = '✓ Versendet';
          attachFallbackDownload(hint, [{ blob: pdfBlob, name: pdfName }, { blob: csvBlob, name: csvName }]);
          appendOriginalReminder(hint);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
          }
        }
      }

      // Desktop / unsupported: download PDF + CSV + mail draft, offer manual buttons
      triggerDownload(pdfBlob, pdfName);
      setTimeout(() => triggerDownload(csvBlob, csvName), 250);

      const mailto = 'mailto:' + encodeURIComponent(TREASURER) +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#1a1a1a';
      const draftBlob = buildEmailDraftHtml({
        to: TREASURER, subject, body, pdfName, csvName, accent: accentColor,
      });

      // Try opening mailto via synthetic anchor click
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = mailto;
        a.target = '_self';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, 700);

      hint.style.color = '#1a1a1a';
      hint.innerHTML = '✓ <strong>' + pdfName + '</strong> und <strong>' + csvName + '</strong> wurden heruntergeladen.<br><span style="color:#666">Falls sich die Mail-App nicht von selbst öffnet, nutze einen der Buttons:</span>';

      const btnRow = document.createElement('div');
      btnRow.style.marginTop = '0.75rem';
      btnRow.style.display = 'flex';
      btnRow.style.flexWrap = 'wrap';
      btnRow.style.gap = '0.5rem';
      btnRow.style.justifyContent = 'center';

      const mailLink = document.createElement('a');
      mailLink.href = mailto;
      mailLink.textContent = '→ Mail-Entwurf öffnen';
      mailLink.title = 'Öffnet die Standard-Mail-App mit Empfänger und Inhalt.';
      mailLink.style.padding = '0.6rem 1.1rem';
      mailLink.style.background = 'var(--accent)';
      mailLink.style.color = '#fff';
      mailLink.style.borderRadius = '10px';
      mailLink.style.textDecoration = 'none';
      mailLink.style.fontSize = '0.9rem';
      mailLink.style.fontWeight = '500';

      const draftLink = document.createElement('a');
      draftLink.href = URL.createObjectURL(draftBlob);
      draftLink.download = draftName;
      draftLink.textContent = '↓ Mail-Entwurf als Datei';
      draftLink.title = 'Lädt eine HTML-Datei. Doppelklick öffnet sie im Browser — mit Mail-Button und kopierbarem Inhalt. Funktioniert auch wenn keine Mail-App eingerichtet ist.';
      draftLink.style.padding = '0.6rem 1.1rem';
      draftLink.style.background = '#fff';
      draftLink.style.color = 'var(--accent)';
      draftLink.style.border = '1px solid var(--accent)';
      draftLink.style.borderRadius = '10px';
      draftLink.style.textDecoration = 'none';
      draftLink.style.fontSize = '0.9rem';
      draftLink.style.fontWeight = '500';

      btnRow.appendChild(mailLink);
      btnRow.appendChild(draftLink);
      hint.appendChild(btnRow);

      const tipDiv = document.createElement('div');
      tipDiv.style.fontSize = '0.78rem';
      tipDiv.style.color = '#888';
      tipDiv.style.marginTop = '0.6rem';
      tipDiv.style.lineHeight = '1.5';
      tipDiv.textContent = 'Klappt der Button nicht? Lade den „Mail-Entwurf als Datei" und öffne die HTML per Doppelklick — darin ist nochmal ein Mail-Button plus der komplette Mail-Text zum Kopieren.';
      hint.appendChild(tipDiv);

      attachFallbackDownload(hint, [{ blob: pdfBlob, name: pdfName }, { blob: csvBlob, name: csvName }]);
      appendOriginalReminder(hint);

      submitBtn.textContent = '✓ Bereit zum Anhängen';
    } catch (err) {
      console.error(err);
      hint.style.color = '#c0392b';
      hint.textContent = 'Fehler: ' + (err && err.message || err);
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  function appendOriginalReminder(hintEl) {
    if (!REQUIRE_ORIGINAL || !OFFICE_ADDRESS) return;
    const c = document.createElement('div');
    c.style.background = '#fffbe5';
    c.style.border = '1px solid #f0e5b0';
    c.style.color = '#5a4f10';
    c.style.padding = '0.85rem 1rem';
    c.style.borderRadius = '8px';
    c.style.margin = '0.85rem 0 0';
    c.style.fontSize = '0.88rem';
    c.style.lineHeight = '1.5';
    c.style.textAlign = 'left';
    c.innerHTML = '<b style="color:#1a1a1a">Wichtig — Originalbelege</b><div style="margin-top:0.3rem">Bitte die Belege zusätzlich postalisch einreichen an:</div><pre style="margin-top:0.4rem;font-family:inherit;color:#1a1a1a;white-space:pre-wrap;background:#fff;border:1px solid #f0e5b0;border-radius:6px;padding:0.5rem 0.7rem">' + OFFICE_ADDRESS.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])) + '</pre>';
    hintEl.appendChild(c);
  }

  function attachFallbackDownload(hint, files) {
    const wrap = document.createElement('div');
    wrap.style.marginTop = '0.6rem';
    wrap.style.display = 'flex';
    wrap.style.gap = '0.5rem';
    wrap.style.flexWrap = 'wrap';
    wrap.style.justifyContent = 'center';
    files.forEach(f => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(f.blob);
      a.download = f.name;
      a.textContent = '↓ ' + f.name;
      a.style.fontSize = '0.85rem';
      a.style.color = '#666';
      a.style.textDecoration = 'underline';
      wrap.appendChild(a);
    });
    hint.appendChild(wrap);
  }
})();
`;
}

function buildManifest(s) {
    return JSON.stringify({
        name: s.title || 'Politischer Homescreen',
        short_name: (s.title || 'Homescreen').slice(0, 12),
        description: s.subtitle || 'Mobiler Homescreen für Mitglieder und Aktive',
        start_url: '.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fafafa',
        theme_color: s.primaryColor,
        icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        ],
    }, null, 2);
}

// ============================================================
// ICON PNG GENERATION (canvas)
// ============================================================
async function generateIconPng(size, primaryColor, label, customLogoDataURL) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Background (rounded square)
    const radius = Math.round(size * 0.22);
    ctx.fillStyle = primaryColor;
    roundedRect(ctx, 0, 0, size, size, radius);
    ctx.fill();

    if (customLogoDataURL) {
        const img = await loadImg(customLogoDataURL);
        // Fit logo with padding
        const pad = Math.round(size * 0.15);
        const inner = size - pad * 2;
        const ratio = Math.min(inner / img.width, inner / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    } else {
        // Initial(s) badge
        const text = label || '•';
        ctx.fillStyle = isLightColor(primaryColor) ? '#000' : '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const fontSize = Math.round(size * (text.length > 2 ? 0.32 : text.length > 1 ? 0.42 : 0.55));
        ctx.font = `600 ${fontSize}px Inter, system-ui, -apple-system, Arial, sans-serif`;
        ctx.fillText(text, size / 2, size / 2 + fontSize * 0.04);
    }

    return new Promise(resolve => canvas.toBlob(resolve, 'image/png', 0.92));
}

function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function loadImg(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

function isLightColor(hex) {
    const m = hex.replace('#', '');
    const expanded = m.length === 3 ? m.split('').map(c => c + c).join('') : m;
    const r = parseInt(expanded.slice(0, 2), 16);
    const g = parseInt(expanded.slice(2, 4), 16);
    const b = parseInt(expanded.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.65;
}

async function fetchJspdfBlob() {
    // 1. Prefer local file (works when served via http server, also some browsers from file://)
    try {
        const tag = document.querySelector('script[src*="jspdf.umd.min.js"]');
        const src = tag ? tag.src : 'jspdf.umd.min.js';
        const res = await fetch(src);
        if (res.ok) return await res.blob();
    } catch (e) { /* ignore, try CDN */ }
    // 2. Fallback: CDN
    try {
        const res = await fetch('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
        if (res.ok) return await res.blob();
    } catch (e) { /* ignore */ }
    return null;
}

function dataURLtoUint8(dataURL) {
    const [meta, b64] = dataURL.split(',');
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
}

// ============================================================
// ZIP
// ============================================================
async function generateZip() {
    if (state.enableForm && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.treasurerEmail || '')) {
        alert('Bitte eine gültige Schatzmeister-Email eintragen, bevor du den Homescreen generierst.\n(Oder das Abrechnungsformular deaktivieren, falls nicht benötigt.)');
        $('#treasurerEmail').focus();
        return;
    }
    if (state.enableForm && state.requireOriginal && !(state.officeAddress || '').trim()) {
        alert('Du hast „Originalbelege müssen postalisch eingereicht werden" aktiviert — bitte die Adresse der Geschäftsstelle eintragen.');
        $('#officeAddress').focus();
        return;
    }

    const btn = $('#generate');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Generiere…';

    try {
        const zip = new JSZip();
        const folder = zip.folder('homescreen');
        const party = PARTIES.find(p => p.id === state.party) || PARTIES[0];

        folder.file('index.html', buildIndexHtml(state));
        folder.file('styles.css', buildStylesCss(state));
        folder.file('script.js', buildScriptJs(state));
        folder.file('manifest.json', buildManifest(state));

        // Bundle jsPDF: try local first, then CDN
        const jspdfBlob = await fetchJspdfBlob();
        if (jspdfBlob) {
            folder.file('jspdf.umd.min.js', jspdfBlob);
        } else {
            console.warn('jspdf.umd.min.js konnte nicht eingebettet werden — Output wird CDN benötigen.');
        }

        // PWA / Apple touch icons
        const label = state.logoDataURL ? null : party.initials;
        const [icon192, icon512, apple] = await Promise.all([
            generateIconPng(192, state.primaryColor, label, state.logoDataURL),
            generateIconPng(512, state.primaryColor, label, state.logoDataURL),
            generateIconPng(180, state.primaryColor, label, state.logoDataURL),
        ]);
        folder.file('icon-192.png', icon192);
        folder.file('icon-512.png', icon512);
        folder.file('apple-touch-icon.png', apple);

        // Optional uploaded logo (saved as logo.<ext> for in-page header)
        if (state.logoDataURL) {
            folder.file('logo.' + state.logoExt, dataURLtoUint8(state.logoDataURL));
        }

        // Anleitung + README
        folder.file('ANLEITUNG.html', buildInstructionsHtml(state));
        folder.file('README.txt', readmeText(state));

        const blob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const safeName = (state.title || 'homescreen').toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'homescreen';
        a.download = `${safeName}.zip`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    } catch (err) {
        console.error(err);
        alert('Fehler beim Erzeugen: ' + (err && err.message || err));
    } finally {
        btn.disabled = false;
        btn.innerHTML = original;
    }
}

function readmeText(s) {
    return `Politischer Homescreen
======================

Schnelleinstieg:  Doppelklick auf ANLEITUNG.html (im selben Ordner)
                  öffnet eine ausführliche Anleitung im Browser.

Kurzfassung:
- Alle Dateien aus diesem Ordner zusammen auf einen Webserver
  hochladen — ins Stammverzeichnis (Document Root, oft "htdocs",
  "public_html" oder "www").
- HTTPS ist Pflicht für PWA-Features (Add to Home Screen, Web Share).
- Empfänger der Abrechnung: ${s.treasurerEmail || '(noch nicht gesetzt)'}

Inhalt:
- index.html              Hauptseite (Einstieg)
- styles.css, script.js   Layout & Logik
- jspdf.umd.min.js        PDF-Bibliothek (~360 KB), MUSS daneben liegen
- manifest.json           PWA-Manifest
- icon-*.png              App-Icons
- ANLEITUNG.html          ausführliche Anleitung
- README.txt              diese Datei

Generiert mit dem Politischer-Homescreen-Generator.
`;
}

function buildInstructionsHtml(s) {
    const accent = s.primaryColor || '#1a1a1a';
    const title = s.title || 'Politischer Homescreen';
    const treasurerLine = s.treasurerEmail || '(noch nicht gesetzt)';
    const logoLine = s.logoDataURL
        ? '<div class="files-row"><code>logo.' + escapeHTML(s.logoExt || 'png') + '</code><span>Dein hochgeladenes Logo (Header).</span></div>'
        : '';
    return new Blob([
        '<!DOCTYPE html>\n',
        '<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
        '<title>Anleitung — ', escapeHTML(title), '</title>',
        '<style>',
        ':root{--accent:', accent, '}',
        '*{box-sizing:border-box;margin:0;padding:0}',
        'body{font-family:-apple-system,BlinkMacSystemFont,"Inter",sans-serif;background:#f0f0f0;color:#1a1a1a;-webkit-font-smoothing:antialiased;line-height:1.6;padding:2rem 1.5rem}',
        '.wrap{max-width:780px;margin:0 auto;background:#fff;border-radius:14px;border:1px solid #e0e0e0;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.04)}',
        'header.top{background:var(--accent);color:#fff;padding:2rem 2rem 1.6rem}',
        'header.top .eyebrow{font-size:0.72rem;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;opacity:0.85;margin-bottom:0.4rem}',
        'header.top h1{font-size:1.6rem;font-weight:600;letter-spacing:-0.01em}',
        'header.top p{font-size:0.95rem;opacity:0.92;margin-top:0.5rem}',
        '.body{padding:2rem}',
        'h2{font-size:1.05rem;font-weight:600;margin-top:2.4rem;margin-bottom:0.6rem;letter-spacing:-0.005em;display:flex;align-items:center;gap:0.7rem}',
        'h2:first-child{margin-top:0}',
        'h2 .num{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--accent);color:#fff;font-size:0.8rem;font-weight:600;flex-shrink:0}',
        'h3{font-size:0.95rem;font-weight:500;margin-top:1.3rem;margin-bottom:0.4rem;color:#333}',
        'p{margin-bottom:0.7rem;font-size:0.95rem;color:#2a2a2a}',
        'p:last-child{margin-bottom:0}',
        'ul,ol{margin:0.4rem 0 1rem 1.6rem;font-size:0.95rem}',
        'li{margin-bottom:0.35rem;color:#2a2a2a}',
        'code{font-family:"SF Mono",Menlo,Consolas,monospace;font-size:0.86em;background:#f0f0f0;padding:0.1em 0.4em;border-radius:4px;color:#1a1a1a}',
        '.files{margin:0.8rem 0 1rem;border:1px solid #eee;border-radius:8px;overflow:hidden;background:#fafafa}',
        '.files-row{display:grid;grid-template-columns:200px 1fr;gap:1rem;padding:0.55rem 1rem;border-bottom:1px solid #ececec;font-size:0.86rem;align-items:start}',
        '.files-row:last-child{border-bottom:none}',
        '.files-row code{background:transparent;padding:0;font-weight:500;font-size:0.86em}',
        '.files-row span{color:#666;line-height:1.5}',
        '.callout{border-radius:8px;padding:0.95rem 1.1rem;margin:1rem 0;font-size:0.9rem;border:1px solid}',
        '.callout-warn{background:#fffbe5;border-color:#f0e5b0;color:#5a4f10}',
        '.callout-info{background:#eef5ff;border-color:#cfe1f7;color:#1a3550}',
        '.callout b{color:#1a1a1a}',
        'a{color:var(--accent);font-weight:500}',
        '.badge{display:inline-block;padding:0.15rem 0.55rem;border-radius:999px;background:#f0f0f0;color:#666;font-size:0.78rem;font-weight:500;margin-left:0.4rem}',
        'footer.foot{padding:1.4rem 2rem;background:#fafafa;border-top:1px solid #eee;font-size:0.8rem;color:#888;text-align:center}',
        '@media(max-width:600px){.files-row{grid-template-columns:1fr;gap:0.2rem}.body{padding:1.5rem}}',
        '</style></head><body>',
        '<div class="wrap">',
        '<header class="top">',
        '<div class="eyebrow">Anleitung</div>',
        '<h1>', escapeHTML(title), '</h1>',
        '<p>So bringst du diesen Homescreen online und gibst ihn deinen Mitgliedern.</p>',
        '</header>',
        '<div class="body">',

        '<h2><span class="num">1</span> Was ist drin</h2>',
        '<p>Das Paket ist eine fertige, statische Webseite — kein Server, keine Datenbank, keine Tracker.</p>',
        '<div class="files">',
        '<div class="files-row"><code>index.html</code><span>Die Hauptseite. Wird beim Aufruf der Domain geladen.</span></div>',
        '<div class="files-row"><code>styles.css</code><span>Layout, Farben, Mobile-Optimierung.</span></div>',
        '<div class="files-row"><code>script.js</code><span>View-Toggle, Formular-Logik, IBAN-Prüfung, PDF/CSV-Erzeugung, Versand.</span></div>',
        '<div class="files-row"><code>jspdf.umd.min.js</code><span>PDF-Bibliothek (~360 KB). Erlaubt das Erzeugen der Abrechnungs-PDFs direkt im Browser. <b>Muss zwingend im selben Ordner liegen.</b></span></div>',
        '<div class="files-row"><code>manifest.json</code><span>PWA-Manifest. Sagt dem Browser, dass die Seite als App auf den Startbildschirm gelegt werden kann.</span></div>',
        '<div class="files-row"><code>icon-192.png<br>icon-512.png<br>apple-touch-icon.png</code><span>App-Icons für Android, Chrome und iOS.</span></div>',
        logoLine,
        '<div class="files-row"><code>README.txt</code><span>Kurzfassung dieser Anleitung (für die Konsole).</span></div>',
        '<div class="files-row"><code>ANLEITUNG.html</code><span>Diese Datei.</span></div>',
        '</div>',

        '<h2><span class="num">2</span> Wo lege ich die Dateien hin?</h2>',
        '<div class="callout callout-warn"><b>Wichtig:</b> Alle Dateien aus diesem Ordner gehören <b>gemeinsam in den gleichen Zielordner</b>. Wenn auch nur eine Datei fehlt (z. B. <code>jspdf.umd.min.js</code>), funktioniert die Seite nicht mehr richtig.</div>',

        '<h3>Variante A · Eigener Webspace (FTP/SFTP)<span class="badge">am häufigsten</span></h3>',
        '<p>Verbinde dich per FTP-Programm (z. B. Cyberduck, FileZilla) mit deinem Webhoster. Lade alle Dateien dieses Ordners ins <b>Stammverzeichnis der Domain</b> hoch — typischerweise heißt das:</p>',
        '<ul>',
        '<li><code>htdocs/</code> &nbsp;(z. B. Strato, 1&1/IONOS)</li>',
        '<li><code>public_html/</code> &nbsp;(cPanel, viele Shared-Hoster)</li>',
        '<li><code>www/</code> &nbsp;(Uberspace, eigene Server)</li>',
        '</ul>',
        '<p>Die Seite ist dann unter <code>https://deine-domain.de/</code> direkt erreichbar.</p>',

        '<h3>Variante B · Netlify Drop<span class="badge">kostenlos, ohne Konto nötig</span></h3>',
        '<ol>',
        '<li>Auf <a href="https://app.netlify.com/drop" target="_blank" rel="noopener">app.netlify.com/drop</a> gehen</li>',
        '<li>Den entpackten Ordner per Drag &amp; Drop ins Browserfenster ziehen</li>',
        '<li>Netlify gibt dir innerhalb weniger Sekunden eine Adresse wie <code>frohlich-glanz-12345.netlify.app</code></li>',
        '<li>Optional: in den Netlify-Einstellungen eine eigene Domain verknüpfen</li>',
        '</ol>',

        '<h3>Variante C · GitHub Pages<span class="badge">kostenlos, mit Git-Kenntnissen</span></h3>',
        '<ol>',
        '<li>Repository erstellen, alle Dateien committen und pushen</li>',
        '<li>In <i>Settings → Pages</i> die Quelle auf <code>main</code> / Root stellen</li>',
        '<li>URL ist dann <code>https://nutzername.github.io/repo-name/</code></li>',
        '</ol>',

        '<h3>Variante D · Lokal testen</h3>',
        '<p>Doppelklick auf <code>index.html</code> öffnet die Seite im Browser. Geht zum Anschauen des Layouts. Aber: PWA-Features (Anheften, Web Share, Kamera-Zugriff) funktionieren so <b>nicht</b> — dafür brauchst du HTTPS-Hosting.</p>',

        '<div class="callout callout-info"><b>HTTPS ist Pflicht</b> für „Zum Home-Bildschirm hinzufügen", Web Share und Kamera-Aufnahmen. Netlify und GitHub Pages liefern HTTPS automatisch. Bei eigenem Webspace: Let’s-Encrypt-Zertifikat aktivieren (alle größeren Hoster bieten das mit ein, zwei Klicks an).</div>',

        '<h2><span class="num">3</span> Mitgliedern den Zugang geben</h2>',
        '<p>Den Link einfach in eure Chat-Gruppe / per Mail teilen. Mitglieder rufen die URL auf und können die Seite als App auf ihren Startbildschirm legen:</p>',
        '<ul>',
        '<li><b>iPhone (Safari):</b> unten auf das Teilen-Symbol → <i>„Zum Home-Bildschirm"</i></li>',
        '<li><b>Android (Chrome):</b> Menü oben rechts (drei Punkte) → <i>„Zum Startbildschirm hinzufügen"</i></li>',
        '<li><b>Desktop (Chrome / Edge):</b> in der Adressleiste erscheint ein Installier-Symbol — die Seite läuft dann wie eine eigenständige App im Fenster</li>',
        '</ul>',

        '<h2><span class="num">4</span> Spätere Änderungen</h2>',
        '<p>Du willst Links austauschen, die Schatzmeister-Email ändern oder die Parteifarbe wechseln?</p>',
        '<ol>',
        '<li>Den Generator (<code>generator.html</code>) wieder öffnen</li>',
        '<li>Konfiguration anpassen</li>',
        '<li>Neu „Homescreen als ZIP herunterladen"</li>',
        '<li>Beim Hoster die alten Dateien durch die neuen ersetzen</li>',
        '</ol>',
        '<p>Mitglieder, die die App schon angeheftet haben, sehen nach einem Reload die Änderungen automatisch.</p>',

        '<h2><span class="num">5</span> Datenschutz &amp; Sicherheit</h2>',
        '<ul>',
        '<li>Es gibt <b>keinen Server</b> hinter der Seite. Alles läuft im Browser des Nutzers.</li>',
        '<li>Mitglieder-Eingaben (Name, IBAN, Belege, Unterschrift) verlassen das Gerät nur, wenn das Mitglied die Mail an den Schatzmeister selbst auslöst.</li>',
        '<li>Es gibt keine Cookies, kein Tracking, keine Drittdienste — auch jsPDF läuft lokal aus dem mitgelieferten Ordner.</li>',
        '<li>Konfigurierte Schatzmeister-Email: <code>', escapeHTML(treasurerLine), '</code></li>',
        '</ul>',

        '<h2><span class="num">6</span> Wenn was nicht klappt</h2>',

        '<h3>„PDF-Bibliothek konnte nicht geladen werden"</h3>',
        '<p>Die Datei <code>jspdf.umd.min.js</code> liegt nicht neben <code>index.html</code>. Beim Upload prüfen, ob sie wirklich mitkopiert wurde.</p>',

        '<h3>Mail-App öffnet sich nach dem Submit nicht</h3>',
        '<p>Drei Fallbacks sind eingebaut:</p>',
        '<ol>',
        '<li><b>Auto-Versuch:</b> Submit öffnet die Standard-Mail-App automatisch</li>',
        '<li><b>Button „→ Mail-Entwurf öffnen":</b> erscheint im grünen Hinweis nach dem Submit — nutzt frische User-Aktivierung und klappt zuverlässiger</li>',
        '<li><b>„↓ Mail-Entwurf als Datei":</b> lädt eine HTML-Datei herunter. Doppelklick öffnet sie im Browser, dort gibt es nochmal einen Mail-Button und den Inhalt zum Kopieren — geht auch ohne eingerichtete Mail-App</li>',
        '</ol>',

        '<h3>Beleg-Foto wird nicht akzeptiert</h3>',
        '<p>Auf iOS/Android öffnet das Pflicht-Feld direkt die Kamera. Falls das nicht klappt, in den Browser-Einstellungen den Kamera-Zugriff für die Seite freigeben.</p>',

        '<h3>„Zum Home-Bildschirm" wird nicht angeboten</h3>',
        '<p>Funktioniert nur über HTTPS, nicht aus einem lokalen <code>file://</code>-Aufruf. Außerdem muss <code>manifest.json</code> mit hochgeladen sein.</p>',

        '</div>',
        '<footer class="foot">Erzeugt mit dem Politischer-Homescreen-Generator</footer>',
        '</div>',
        '</body></html>',
    ], { type: 'text/html;charset=utf-8' });
}

// ============================================================
// BOOT
// ============================================================
bindConfig();
applyPartyPreset(state.party);
renderPreview();
