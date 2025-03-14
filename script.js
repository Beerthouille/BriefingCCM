// ✅ DARK MODE : thème système + préférence utilisateur
function applyThemeFromPreference() {
    const userPreference = localStorage.getItem("theme");
    if (userPreference === "dark") {
      document.body.classList.add("dark-mode");
      document.getElementById("darkToggle").checked = true;
    } else if (userPreference === "light") {
      document.body.classList.remove("dark-mode");
      document.getElementById("darkToggle").checked = false;
    } else {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add("dark-mode");
        document.getElementById("darkToggle").checked = true;
      }
    }
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    applyThemeFromPreference();
    preloadPDFs(); // ca pour load les pdf
    function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.className = "toast show";
        setTimeout(() => {
          toast.className = toast.className.replace("show", "");
        }, 3000);
      }  
      window.openBriefingPDF = (airportCode) => {
        const pdfFrame = document.getElementById("pdfFrame");
        pdfFrame.src = `Briefing/${airportCode}.pdf`; // ex: Briefing/ARN.pdf
        document.getElementById("pdfModal").style.display = "flex";
      };
      // ✅ Préchargement de tous les briefings PDF (offline readiness)
function preloadPDFs() {
    const pdfList = [
      'ACE','ADB','AGA','AGP','AJA','AYT','BCN','BEG','BER','BIQ','BLQ','BOD','BUD','BWK',
      'CPH','CDG','CHQ','CLY','CTA','DJE','DUB','DUS','DWC','FCO','FLR','FNC','FRA','FUE',
      'GVA','GWT','HAM','HDF','HER','HRG','IBZ','INN','JMK','JTR','KGS','KRK','LCY','LEI',
      'LIN','LIS','LJU','LPA','LUX','LXR','MAD','MAH','MAN','MIR','MPL','MUC','MXP','NAP',
      'NCE','OLB','OPO','ORY','OSL','OTP','PMI','PMO','PRG','PSR','RAK','RHO','RMF','RMI',
      'SPC','SPU','SID','SKG','SUF','SZG','TFS','TGD','TIV','TLN','TUN','TXL','VAR','VCE',
      'VIE','VLC','VXE','XRY','ZAD','ARN'
    ];
  
    pdfList.forEach(code => {
      const url = `./Briefing/${code}.pdf`;
      fetch(url).then(() => {
        console.log(`📥 Preloaded: ${url}`);
      }).catch(err => {
        console.warn(`❌ Failed to preload ${url}`, err);
      });
    });
  }  
      document.getElementById("closePdfModal").addEventListener("click", () => {
        document.getElementById("pdfModal").style.display = "none";
        document.getElementById("pdfFrame").src = "";
      });
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js')
          .then(() => console.log("✅ Service Worker enregistré"))
          .catch(err => console.error("Service Worker erreur", err));
      }      
      window.addEventListener("click", (e) => {
        const modal = document.getElementById("pdfModal");
        if (e.target === modal) {
          modal.style.display = "none";
          document.getElementById("pdfFrame").src = "";
        }
      });      
    // === DARK MODE TOGGLE
    const darkToggle = document.getElementById("darkToggle");
    darkToggle.addEventListener("change", () => {
      document.body.classList.toggle("dark-mode", darkToggle.checked);
      localStorage.setItem("theme", darkToggle.checked ? "dark" : "light");
    });
  
    // === VARIABLES
    const numberOfLegsSelect = document.getElementById("numberOfLegs");
    const legsContainer = document.getElementById("legs-container");
    const destination2Wrapper = document.getElementById("destination2-wrapper");
    const generateBtn = document.getElementById("generateBtn");
    const outputSection = document.getElementById("output");
    const outputContent = document.getElementById("output-content");
  
    const acregSelect = document.getElementById("acreg");
    const destinationSelect = document.getElementById("destination");
    const destination2Select = document.getElementById("destination2");
  
    const specialModal = document.getElementById("specialModal");
    const modalClose = document.getElementById("closeModalBtn");
    const specialTypeSelect = document.getElementById("specialType");
    const specialCountInput = document.getElementById("specialCount");
    const mealTypeWrapper = document.getElementById("mealTypeWrapper");
    const mealTypeSelect = document.getElementById("mealType");
    const seatPickersContainer = document.getElementById("seatPickersContainer");
    const saveSpecialBtn = document.getElementById("saveSpecial");
  
    let currentLegIndex = null;
    const specialsByLeg = [];
  
    // === LOAD AIRCRAFT / AIRPORT
    if (typeof aircraftList !== "undefined") {
      aircraftList.forEach(ac => {
        const opt = document.createElement("option");
        opt.value = ac.reg;
        opt.textContent = `${ac.reg} (${ac.type})`;
        acregSelect.appendChild(opt);
      });
    }
  
    if (typeof airportList !== "undefined") {
      airportList.forEach(ap => {
        const opt = document.createElement("option");
        opt.value = ap.code;
        opt.textContent = `${ap.code} - ${ap.name}`;
        destinationSelect.appendChild(opt);
        destination2Select.appendChild(opt.cloneNode(true));
      });
    }
  
    // === SEATS GENERATOR
    function getAvailableSeats(type) {
      if (type.includes("737-8") || type.includes("737-800")) {
        return generateSeats(1, 31, ["A", "B", "C", "D", "E", "F"]);
      } else if (type.includes("737-700")) {
        return generateSeats(1, 24, ["A", "B", "C", "D", "E", "F"]);
      } else if (type.includes("Q400")) {
        return generateSeats(1, 20, ["A", "C", "D", "F"]);
      } else {
        return [];
      }
    }
  
    function generateSeats(start, end, letters) {
      const seats = [];
      for (let i = start; i <= end; i++) {
        letters.forEach(l => seats.push(`${i}${l}`));
      }
      return seats;
    }
  
    // === SPECIAL MODAL
    window.openSpecialModal = (index) => {
      currentLegIndex = index;
      specialTypeSelect.value = "WCHR";
      specialCountInput.value = 1;
      mealTypeWrapper.style.display = "none";
      mealTypeSelect.value = "VGML";
      seatPickersContainer.innerHTML = "";
      generateSeatPickers();
      specialModal.style.display = "block";
    };
  
    function generateSeatPickers() {
      const count = parseInt(specialCountInput.value);
      const selectedReg = acregSelect.value;
      const aircraft = aircraftList.find(a => a.reg === selectedReg);
      const seats = getAvailableSeats(aircraft ? aircraft.type : "");
  
      seatPickersContainer.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const label = document.createElement("label");
        label.textContent = `Siège ${i + 1}`;
        const select = document.createElement("select");
        seats.forEach(seat => {
          const opt = document.createElement("option");
          opt.value = seat;
          opt.textContent = seat;
          select.appendChild(opt);
        });
        seatPickersContainer.appendChild(label);
        seatPickersContainer.appendChild(select);
      }
    }
  
    specialTypeSelect.addEventListener("change", () => {
      mealTypeWrapper.style.display = specialTypeSelect.value === "MEALS" ? "block" : "none";
      generateSeatPickers();
    });
  
    specialCountInput.addEventListener("input", generateSeatPickers);
    modalClose.addEventListener("click", () => specialModal.style.display = "none");
    window.addEventListener("click", e => {
      if (e.target === specialModal) specialModal.style.display = "none";
    });
  
    saveSpecialBtn.addEventListener("click", () => {
      if (currentLegIndex === null) return;
      const type = specialTypeSelect.value;
      const count = parseInt(specialCountInput.value);
      const seats = Array.from(seatPickersContainer.querySelectorAll("select")).map(sel => sel.value);
      const meal = type === "MEALS" ? mealTypeSelect.value : null;
      const special = { type, count, seats, meal };
      specialsByLeg[currentLegIndex].push(special);
      renderSpecials(currentLegIndex);
      specialModal.style.display = "none";
    });
  
    function renderSpecials(index) {
      const container = document.getElementById(`specialsList${index}`);
      container.innerHTML = "";
      specialsByLeg[index].forEach((sp, idx) => {
        const li = document.createElement("li");
        let text = `• ${sp.type} - ${sp.count} pax - ${sp.seats.join(", ")}`;
        if (sp.meal) text += ` → ${sp.meal}`;
        li.textContent = text;
        const del = document.createElement("button");
        del.textContent = "❌";
        del.onclick = () => {
          specialsByLeg[index].splice(idx, 1);
          renderSpecials(index);
        };
        li.appendChild(del);
        container.appendChild(li);
      });
    }
  
    function generateLegs(count) {
      legsContainer.innerHTML = "";
      specialsByLeg.length = 0;
  
      for (let i = 0; i < count; i++) {
        specialsByLeg.push([]);
        const div = document.createElement("div");
        div.classList.add("groupbox");
        div.innerHTML = `
          <h3>✈️ Leg ${i + 1}</h3>
          <label>Flight Nbr</label><input type="text" id="flight${i}">
          <div class="row">
            <div class="col"><label>STD</label><input type="time" id="std${i}"></div>
            <div class="col"><label>STA</label><input type="time" id="sta${i}"></div>
          </div>
          <div class="row">
            <div class="col"><label>CONF</label><input type="text" id="conf${i}"></div>
            <div class="col"><label>FT</label><input type="text" id="ft${i}"></div>
            <div class="col">
            <label>PAX Business (C)</label>
            <select id="paxJ${i}">
            ${[...Array(37).keys()].map(n => `<option value="${n}">${n}</option>`).join('')}
            </select>
            </div>
            <div class="col">
            <label>PAX Economy (Y)</label>
            <select id="paxY${i}">
            ${[...Array(187).keys()].map(n => `<option value="${n}">${n}</option>`).join('')}
            </select>
            </div>
          </div>
          <button onclick="openSpecialModal(${i})">➕ Ajouter un Special</button>
          <ul id="specialsList${i}"></ul>
        `;
        legsContainer.appendChild(div);
      }
    }
  
    numberOfLegsSelect.addEventListener("change", () => {
      const count = parseInt(numberOfLegsSelect.value);
      destination2Wrapper.style.display = count > 2 ? "block" : "none";
      generateLegs(count);
    });
  
    generateLegs(parseInt(numberOfLegsSelect.value));
  
// ✅ BOUTON GÉNÉRER
generateBtn.addEventListener("click", () => {
    const html = [];
    const date = document.getElementById("date").value;
    const destination1 = destinationSelect.value;
    const destination2 = destination2Wrapper.style.display === "block" ? destination2Select.value : null;
    const ctot = document.getElementById("ctot").value;
    const acpos = document.getElementById("acpos").value;
    const acreg = acregSelect.value;
    const selectedAC = aircraftList.find(a => a.reg === acreg);
    const actype = selectedAC ? selectedAC.type : "";
  
    html.push(`<h3>📋 Briefing Général</h3>`);
    html.push(`<h4 style="font-size:1.3rem; margin-bottom:0.5rem;">📍 Destination : <span style="color:#007aff; font-weight:bold; cursor:pointer;" onclick="openBriefingPDF('${destination1}')">${destination1}</span></h4>`);
    if (destination2) {
    html.push(`<h4 style="font-size:1.3rem; margin-bottom:0.5rem;">📍 Destination 2 : <span style="color:#007aff; font-weight:bold; cursor:pointer;" onclick="openBriefingPDF('${destination2}')">${destination2}</span></h4>`);
    }
    html.push(`<p><strong>📅 Date:</strong> ${date} &nbsp; | &nbsp; <strong>🌐 CTOT:</strong> ${ctot} &nbsp; | &nbsp; <strong>📍 A/C Pos:</strong> ${acpos} &nbsp; | &nbsp; <strong>✈️ Reg:</strong> ${acreg} &nbsp; | &nbsp; <strong>Type:</strong> ${actype}</p>`);
    html.push(`<hr><h3>📂 Vols du jour</h3>`);
    const count = parseInt(numberOfLegsSelect.value);
    for (let i = 0; i < count; i++) {
      const flight = document.getElementById(`flight${i}`).value;
      const std = document.getElementById(`std${i}`).value;
      const sta = document.getElementById(`sta${i}`).value;
      const conf = document.getElementById(`conf${i}`).value;
      const ft = document.getElementById(`ft${i}`).value;
      const paxJ = document.getElementById(`paxJ${i}`).value;
      const paxY = document.getElementById(`paxY${i}`).value;
  
      html.push(`<p><strong>✈️ Flight:</strong> ${flight} &nbsp; | &nbsp; <strong>STD:</strong> ${std} &nbsp; | &nbsp; <strong>STA:</strong> ${sta} &nbsp; | &nbsp; <strong>CONF:</strong> ${conf}</p>`);
      html.push(`<p><strong>🕓 FT:</strong> ${ft} &nbsp;&nbsp;&nbsp; <strong>👥 PAX:</strong> ${paxJ}C / ${paxY}Y</p>`);
  
      if (specialsByLeg[i].length > 0) {
        html.push(`<strong>Spécificités :</strong>`);
        specialsByLeg[i].forEach(sp => {
          let line = `• ${sp.type} - ${sp.count} pax - ${sp.seats.join(", ")}`;
          if (sp.meal) line += ` → ${sp.meal}`;
          html.push(`<p>${line}</p>`);
        });
      }
      html.push(`<hr>`);
    }
  
    const ficheFinaleHTML = html.join("");
    outputContent.innerHTML = ficheFinaleHTML;
    document.querySelector("main").style.display = "none";
    outputSection.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    
  // ✅ Enregistrement des données du formulaire
const formData = {
    date,
    destination1,
    destination2,
    ctot,
    acpos,
    acreg,
    numberOfLegs: count,
    legs: []
  };
  
  for (let i = 0; i < count; i++) {
    formData.legs.push({
      flight: document.getElementById(`flight${i}`).value,
      std: document.getElementById(`std${i}`).value,
      sta: document.getElementById(`sta${i}`).value,
      conf: document.getElementById(`conf${i}`).value,
      ft: document.getElementById(`ft${i}`).value,
      paxJ: document.getElementById(`paxJ${i}`).value,
      paxY: document.getElementById(`paxY${i}`).value,
      specials: specialsByLeg[i]
    });
  }
  
  localStorage.setItem("savedFormData", JSON.stringify(formData));  
    // ✅ SAUVEGARDE
    localStorage.setItem("savedFiche", ficheFinaleHTML);
  });  
    // ✅ AU RECHARGEMENT, RESTAURATION
    const savedFiche = localStorage.getItem("savedFiche");
    if (savedFiche) {
      outputContent.innerHTML = savedFiche;
      document.querySelector("main").style.display = "none";
      outputSection.style.display = "block";
    }
  
    // ✅ FONCTION MODIFIER
    window.editForm = () => {
      document.querySelector("main").style.display = "block";
      outputSection.style.display = "none";
      document.getElementById("legal-section").style.display = "none";
      document.getElementById("about-section").style.display = "none";
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  
    // ✅ NAVIGATION SECTIONS
    window.showSection = (section) => {
      document.querySelector("main").style.display = "none";
      outputSection.style.display = "none";
      document.getElementById("legal-section").style.display = "none";
      document.getElementById("about-section").style.display = "none";
      if (section === "form") editForm();
      if (section === "legal") document.getElementById("legal-section").style.display = "block";
      if (section === "about") document.getElementById("about-section").style.display = "block";
    };
  
    // ✅ CLEAR SAUVEGARDE (optionnel)
    window.clearSavedFiche = () => {
      localStorage.removeItem("savedFiche");
      showToast("🗑 Fiche supprimée !");
      setTimeout(() => location.reload(), 1500);
    };
  });
// ✅ LOAD FICHE MANUELLEMENT + REMPLISSAGE FORMULAIRE
window.loadSavedData = () => {
    const savedFormData = JSON.parse(localStorage.getItem("savedFormData"));
  
    if (savedFormData) {
      // Champs généraux
      document.getElementById("date").value = savedFormData.date || "";
      document.getElementById("destination").value = savedFormData.destination1 || "";
      if (savedFormData.destination2) {
        document.getElementById("destination2-wrapper").style.display = "block";
        document.getElementById("destination2").value = savedFormData.destination2;
      }
      document.getElementById("ctot").value = savedFormData.ctot || "";
      document.getElementById("acpos").value = savedFormData.acpos || "";
      document.getElementById("acreg").value = savedFormData.acreg || "";
      document.getElementById("numberOfLegs").value = savedFormData.numberOfLegs;
  
      // Regénérer les legs
      generateLegs(parseInt(savedFormData.numberOfLegs));
  
      // Remplir les infos legs
      savedFormData.legs.forEach((leg, i) => {
        document.getElementById(`flight${i}`).value = leg.flight || "";
        document.getElementById(`std${i}`).value = leg.std || "";
        document.getElementById(`sta${i}`).value = leg.sta || "";
        document.getElementById(`conf${i}`).value = leg.conf || "";
        document.getElementById(`ft${i}`).value = leg.ft || "";
        document.getElementById(`paxJ${i}`).value = leg.paxJ || "0";
        document.getElementById(`paxY${i}`).value = leg.paxY || "0";
  
        specialsByLeg[i] = leg.specials || [];
        renderSpecials(i);
      });
  
      showToast("✅ Données formulaire chargées !");
    } else {
      showToast("⚠ Aucune fiche sauvegardée.");
    }
  };
  
  