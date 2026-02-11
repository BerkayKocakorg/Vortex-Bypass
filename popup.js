function applyTranslations() {
    // Normal metinler için
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.innerText = chrome.i18n.getMessage(el.getAttribute('data-i18n'));
    });
    // Placeholder (input) için
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = chrome.i18n.getMessage(el.getAttribute('data-i18n-placeholder'));
    });
}

// Popup açıldığında çeviriyi uygula
document.addEventListener('DOMContentLoaded', applyTranslations);

const statusSwitch = document.getElementById('statusSwitch');

// Ayarı yükle
chrome.storage.local.get(['isActive'], (result) => {
    statusSwitch.checked = result.isActive !== false;
});

// Ayar değişince kaydet ve sayfayı yenile
statusSwitch.addEventListener('change', () => {
    chrome.storage.local.set({ isActive: statusSwitch.checked }, () => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) chrome.tabs.reload(tabs[0].id);
        });
    });
});

// Manuel Analiz Butonu
document.getElementById('analyzeBtn').addEventListener('click', () => {
    const url = document.getElementById('linkInput').value;
    const res = document.getElementById('result');
    if (!url) return;

    try {
        const urlObj = new URL(url);
        const params = new URLSearchParams(urlObj.search);
        const target = params.get('url') || params.get('link') || params.get('target');

        if (target && target.startsWith('http')) {
            res.innerHTML = `<a href="${target}" target="_blank" style="color:#22c55e; font-weight:bold;">LİNK BULUNDU: GİT</a>`;
        } else {
            res.innerText = "Gizli link bulunamadı.";
            res.style.color = "#ef4444";
        }
    } catch (e) {
        res.innerText = "Geçersiz URL formatı.";
        res.style.color = "#ef4444";
    }
});

// Rapor Butonu (Sessiz Bildirim)
document.getElementById('reportBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    // İleride burayı Google Form fetch yapısına bağlayabilirsin
    alert("Site teknik inceleme için raporlandı: " + tab.url);
});

// KAHVE BUTONU GÜNCELLEMESİ
document.getElementById('coffeeBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const coffeeUrl = "https://buymeacoffee.com/vortexbypass";
    chrome.tabs.create({ url: coffeeUrl });
});