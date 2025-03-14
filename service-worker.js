const CACHE_NAME = 'briefing-cache-v1';

const FILES_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './airportData.js',
  './AircraftData.js',
  './manifest.json',

  // ✅ PDF Briefings pour chaque aéroport (offline)
  './Briefing/ACE.pdf',
  './Briefing/ADB.pdf',
  './Briefing/AGA.pdf',
  './Briefing/AGP.pdf',
  './Briefing/AJA.pdf',
  './Briefing/AYT.pdf',
  './Briefing/BCN.pdf',
  './Briefing/BEG.pdf',
  './Briefing/BER.pdf',
  './Briefing/BIQ.pdf',
  './Briefing/BLQ.pdf',
  './Briefing/BOD.pdf',
  './Briefing/BUD.pdf',
  './Briefing/BWK.pdf',
  './Briefing/CPH.pdf',
  './Briefing/CDG.pdf',
  './Briefing/CHQ.pdf',
  './Briefing/CLY.pdf',
  './Briefing/CTA.pdf',
  './Briefing/DJE.pdf',
  './Briefing/DUB.pdf',
  './Briefing/DUS.pdf',
  './Briefing/DWC.pdf',
  './Briefing/FCO.pdf',
  './Briefing/FLR.pdf',
  './Briefing/FNC.pdf',
  './Briefing/FRA.pdf',
  './Briefing/FUE.pdf',
  './Briefing/GVA.pdf',
  './Briefing/GWT.pdf',
  './Briefing/HAM.pdf',
  './Briefing/HDF.pdf',
  './Briefing/HER.pdf',
  './Briefing/HRG.pdf',
  './Briefing/IBZ.pdf',
  './Briefing/INN.pdf',
  './Briefing/JMK.pdf',
  './Briefing/JTR.pdf',
  './Briefing/KGS.pdf',
  './Briefing/KRK.pdf',
  './Briefing/LCY.pdf',
  './Briefing/LEI.pdf',
  './Briefing/LIN.pdf',
  './Briefing/LIS.pdf',
  './Briefing/LJU.pdf',
  './Briefing/LPA.pdf',
  './Briefing/LUX.pdf',
  './Briefing/LXR.pdf',
  './Briefing/MAD.pdf',
  './Briefing/MAH.pdf',
  './Briefing/MAN.pdf',
  './Briefing/MIR.pdf',
  './Briefing/MPL.pdf',
  './Briefing/MUC.pdf',
  './Briefing/MXP.pdf',
  './Briefing/NAP.pdf',
  './Briefing/NCE.pdf',
  './Briefing/OLB.pdf',
  './Briefing/OPO.pdf',
  './Briefing/ORY.pdf',
  './Briefing/OSL.pdf',
  './Briefing/OTP.pdf',
  './Briefing/PMI.pdf',
  './Briefing/PMO.pdf',
  './Briefing/PRG.pdf',
  './Briefing/PSR.pdf',
  './Briefing/RAK.pdf',
  './Briefing/RHO.pdf',
  './Briefing/RMF.pdf',
  './Briefing/RMI.pdf',
  './Briefing/SPC.pdf',
  './Briefing/SPU.pdf',
  './Briefing/SID.pdf',
  './Briefing/SKG.pdf',
  './Briefing/SUF.pdf',
  './Briefing/SZG.pdf',
  './Briefing/TFS.pdf',
  './Briefing/TGD.pdf',
  './Briefing/TIV.pdf',
  './Briefing/TLN.pdf',
  './Briefing/TUN.pdf',
  './Briefing/TXL.pdf',
  './Briefing/VAR.pdf',
  './Briefing/VCE.pdf',
  './Briefing/VIE.pdf',
  './Briefing/VLC.pdf',
  './Briefing/VXE.pdf',
  './Briefing/XRY.pdf',
  './Briefing/ZAD.pdf',
  './Briefing/ARN.pdf'
];

// ▶️ Installation du service worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// ▶️ Activation du SW (nettoyage des anciens caches si besoin)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

// ▶️ Interception des requêtes
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
self.addEventListener('fetch', function(event) {
    event.respondWith(
      caches.match(event.request).then(function(response) {
        return response || fetch(event.request);
      })
    );
  });
  