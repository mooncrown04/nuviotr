async function loadRemoteProvider() {
 const remoteUrl = "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/refs/heads/master/nuvio/providers/hdfilmcehennemi2.js";
    try {
        const response = await fetch(remoteUrl);
        const code = await response.text();
        // Uzak sunucudaki kodu çalıştırır
        eval(code); 
    } catch (e) {
        console.error("Sağlayıcı yüklenemedi:", e);
    }
}

loadRemoteProvider();
