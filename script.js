  // Gyűjtemény: a fenti üzenetekből, rövid, nem szó szerinti formában.
    const wisdom = [
      {
        title: "A kifogások rendszere",
        tag: "Felelősség",
        lines: [
          "„Majd ha…” = halogatás.",
          "A körülmények hibáztatása felelősségelhárítás.",
          "A szenvedés fenntartható identitássá válhat."
        ]
      },

      // Példa még 1-2 elemre, hogy lásd a mintát (a többit ugyanígy töltsd):
      {
        title: "A jelen pillanat az egyetlen valóság",
        tag: "Jelenlét",
        lines: [
          "Nincs „különleges” pillanat – csak a pillanat van.",
          "A boldogság nem a jövőben lakik.",
          "A teljes figyelem megváltoztatja az élményt."
        ]
      },
      {
        title: "A tudás nem egyenlő a bölcsességgel",
        tag: "Tanulás",
        lines: [
          "Az információ önmagában kevés.",
          "A tapasztalat alakít át.",
          "A megélésből lesz belső tudás."
        ]
      }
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
      const body = item.lines.map(l => `• ${l}`).join("\n");
      els.quoteText.textContent = `${item.title}\n\n${body}`;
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