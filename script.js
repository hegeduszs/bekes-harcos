  // Gyűjtemény: a fenti üzenetekből, rövid, nem szó szerinti formában.
    const wisdom = [
      { text: "Hol vagy? Itt. Mikor? Most.", tag: "Jelenlét" },
      { text: "Nincs „különleges” pillanat – csak a pillanat van.", tag: "Jelenlét" },
      { text: "A szenvedés gyakran a gondolatokból jön, nem a valóságból.", tag: "Elme" },
      { text: "Tudás ≠ bölcsesség. A tapasztalat számít.", tag: "Tanulás" },
      { text: "Az út fontosabb, mint az eredmény.", tag: "Fókusz" },
      { text: "A kontroll igénye félelemből fakadhat.", tag: "Elengedés" },
      { text: "Az elengedés nem passzivitás, hanem tisztább cselekvés.", tag: "Elengedés" },
      { text: "A fegyelem kényelmetlen – de szabadságot ad.", tag: "Fegyelem" },
      { text: "Nem a gondolataid vagy; csak észleled őket.", tag: "Ego" },
      { text: "A bizonyítási kényszer instabil önértékeléshez vezet.", tag: "Ego" },
      { text: "A krízis lehet ébresztő, nem büntetés.", tag: "Fordulópont" },
      { text: "A fájdalom kapu lehet: bont, hogy újat építs.", tag: "Átalakulás" },
      { text: "A csend kényelmetlen annak, aki az elméjével azonosul.", tag: "Csend" },
      { text: "A test nem hazudik: jelenlétet tanít.", tag: "Test" },
      { text: "A félelem energiája átalakítható fókuszba.", tag: "Bátorság" },
      { text: "A múlt nem határozza meg automatikusan a jövőt.", tag: "Bátorság" },
      { text: "A boldogság sokszor szemlélet: választás és gyakorlás.", tag: "Szemlélet" },
      { text: "A hála nem dísz, hanem tréning.", tag: "Szemlélet" },
      { text: "A harcos nem reagál automatikusan: választ.", tag: "Harcos" },
      { text: "A rugalmasság erő, nem gyengeség.", tag: "Bizalom" },
      { text: "A végesség perspektívát ad: az élet nem „majd egyszer” kezdődik.", tag: "Perspektíva" },
      { text: "A teljesítmény következmény – nem identitás.", tag: "Identitás" }
    ];

    const els = {
      quoteText: document.getElementById("quoteText"),
      tag: document.getElementById("tag"),
      counter: document.getElementById("counter"),
      toast: document.getElementById("toast"),
      btnNext: document.getElementById("btnNext"),
      btnCopy: document.getElementById("btnCopy"),
      btnReset: document.getElementById("btnReset"),
      noRepeat: document.getElementById("noRepeat"),
      spaceKey: document.getElementById("spaceKey"),
    };

    let lastIndex = -1;
    let shownCount = 0;

    function updateCounter(){
      els.counter.textContent = `Dobások: ${shownCount}`;
    }

    function toast(msg){
      els.toast.textContent = msg;
      els.toast.classList.add("show");
      window.clearTimeout(toast._t);
      toast._t = window.setTimeout(() => els.toast.classList.remove("show"), 1200);
    }

    function pickIndex(){
      if (wisdom.length === 0) return -1;
      if (!els.noRepeat.checked || wisdom.length === 1) {
        return Math.floor(Math.random() * wisdom.length);
      }
      let idx;
      do {
        idx = Math.floor(Math.random() * wisdom.length);
      } while (idx === lastIndex);
      return idx;
    }

    function showQuote(){
      const idx = pickIndex();
      if (idx < 0) return;

      const item = wisdom[idx];
      lastIndex = idx;
      shownCount++;
      updateCounter();

      // animáció
      els.quoteText.classList.remove("show");
      window.setTimeout(() => {
        els.quoteText.textContent = item.text;
        els.tag.textContent = `🏷️ ${item.tag}`;
        els.quoteText.classList.add("show");
      }, 80);
    }

    async function copyQuote(){
      const text = els.quoteText.textContent?.trim();
      if (!text) return;
      try{
        await navigator.clipboard.writeText(text);
        toast("Másolva ✅");
      }catch{
        // fallback
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        toast("Másolva ✅");
      }
    }

    function reset(){
      lastIndex = -1;
      shownCount = 0;
      updateCounter();
      els.tag.textContent = "—";
      els.quoteText.classList.remove("show");
      els.quoteText.textContent = "Kattints a „Dobj egy bölcsességet” gombra.";
      window.setTimeout(() => els.quoteText.classList.add("show"), 40);
      toast("Reset kész");
    }

    els.btnNext.addEventListener("click", showQuote);
    els.btnCopy.addEventListener("click", copyQuote);
    els.btnReset.addEventListener("click", reset);

    document.addEventListener("keydown", (e) => {
      if (!els.spaceKey.checked) return;
      if (e.code === "Space") {
        e.preventDefault();
        showQuote();
      }
    });

    // init
    updateCounter();
    els.quoteText.classList.add("show");