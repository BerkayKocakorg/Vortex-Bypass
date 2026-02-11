// 1. URL İÇİNDEKİ GİZLİ LİNKLERİ BUL (Otomatik Yönlendirme)
function bypassCheck() {
    const params = new URLSearchParams(window.location.search);
    const keys = ['url', 'link', 'target', 'dest', 'u', 'redirect'];
    for (let k of keys) {
        if (params.has(k)) {
            let target = params.get(k);
            if (target.startsWith('http')) {
                console.log("Vortex Hedefi Buldu: ", target);
                window.location.href = target;
                return;
            }
        }
    }
}

// 2. SAYAÇLARI SIFIRLA VE ENGELLİ BUTONLARI AKTİF ET
function speedUpTimers() {
    const timers = document.querySelectorAll('[id*="timer"], [id*="count"], [class*="timer"]');
    timers.forEach(el => {
        if (el.innerText.match(/\d+/)) el.innerText = "0";
    });

    // Tıklanmayan veya grileşmiş butonları zorla açar
    const disabledElements = document.querySelectorAll('button[disabled], a[style*="pointer-events: none"], [class*="disabled"]');
    disabledElements.forEach(el => {
        el.removeAttribute('disabled');
        el.style.pointerEvents = "auto";
        el.style.opacity = "1";
        el.style.cursor = "pointer";
    });
}

// 3. GERÇEK DOSYA SERVİSİ LİNKLERİNİ TESPİT ET (Batman Projesi Modu)
function findTrueDownloadButton() {
    const trusted = ['mediafire.com', 'drive.google.com', 'mega.nz', 'zippyshare', 'pixeldrain', '1fichier', 'github.com', 'dropbox.com'];
    const links = document.querySelectorAll('a');

    links.forEach(link => {
        const isTrusted = trusted.some(d => link.href.toLowerCase().includes(d));
        if (isTrusted && !link.id.includes('vortex-processed')) {
            link.id += '-vortex-processed'; // Aynı linki defalarca boyama

            // Görsel İşaretleme
            link.style.setProperty('border', '4px solid #22c55e', 'important');
            link.style.setProperty('box-shadow', '0 0 15px #22c55e', 'important');

            // Üst Barı Oluştur
            createTopBar(link.href);
        }
    });
}

// 4. EKRANIN ÜSTÜNDEKİ BİLGİ VE DESTEK ÇUBUĞU
function createTopBar(url) {
    if (document.getElementById('vortex-top-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'vortex-top-bar';
    bar.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; 
        background: #22c55e; color: white; text-align: center; 
        padding: 12px; z-index: 2147483647; font-weight: bold; 
        font-family: sans-serif; display: flex; justify-content: center; 
        align-items: center; gap: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    `;

    bar.innerHTML = `
        <span style="letter-spacing:1px;">VORTEX: GERÇEK LİNK BULUNDU!</span>
        <a href="${url}" style="color: #0f172a; background: yellow; padding: 5px 15px; border-radius: 4px; text-decoration: none; font-size: 13px;">HEMEN GİT</a>
        <a href="https://buymeacoffee.com/vortexbypass" target="_blank" style="color: white; background: #0f172a; padding: 5px 15px; border-radius: 4px; text-decoration: none; font-size: 12px; font-weight: normal;">☕ Destek Ol</a>
        <span onclick="this.parentElement.remove()" style="cursor:pointer; margin-left: 20px; font-size: 18px;">×</span>
    `;
    document.body.prepend(bar);
}

// 5. ANA KONTROL DÖNGÜSÜ
function main() {
    chrome.storage.local.get(['isActive'], (result) => {
        // Eklenti kapalıysa hiçbir şey yapma ve barı kaldır
        if (result.isActive === false) {
            const bar = document.getElementById('vortex-top-bar');
            if (bar) bar.remove();
            return;
        }

        bypassCheck();
        speedUpTimers();
        findTrueDownloadButton();
    });
}

// Sayfa yüklendiğinde ve dinamik içerikler için her 2 saniyede bir çalıştır
window.addEventListener('load', main);
setInterval(main, 2000);