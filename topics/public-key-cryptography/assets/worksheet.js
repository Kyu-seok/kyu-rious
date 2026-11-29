/* Reusable by-hand worksheet: the learner computes each value and checks it at once.
   Usage: Worksheet.mount(element, { id: "unique-id", steps: [
     { label: "html", answer: 33, hint: "html shown on a miss", why: "html shown when right" },
     { label: "html", pick: [2, 3, 4], answer: [3], hint, why },   // tick every correct option
   ]})
   Numeric answers accept an integer or an array of acceptable integers.
   Correct steps are remembered in this browser (best effort; works without storage). */
const Worksheet = {
  mount(root, cfg) {
    const key = `ws:${cfg.id}`;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { saved = {}; }
    const save = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} };
    const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

    const render = () => {
      root.textContent = "";
      root.classList.add("ws");
      const score = document.createElement("p");
      score.className = "ws-score";
      score.setAttribute("aria-live", "polite");
      const update = () => {
        const done = cfg.steps.filter((_, i) => saved[i] !== undefined).length;
        score.textContent = `${done} of ${cfg.steps.length} checked correct.`;
      };

      cfg.steps.forEach((s, i) => {
        const box = document.createElement("div");
        box.className = "ws-step";
        const label = document.createElement("p");
        label.className = "ws-label";
        label.innerHTML = `<b>${i + 1}.</b> ${s.label}`;
        const row = document.createElement("div");
        row.className = "ws-row";
        const fb = document.createElement("p");
        fb.className = "ws-fb";
        fb.hidden = true;
        fb.setAttribute("aria-live", "polite");

        let read;
        if (s.pick) {
          const boxes = s.pick.map((v) => {
            const l = document.createElement("label");
            l.className = "ws-pick";
            const c = document.createElement("input");
            c.type = "checkbox";
            c.value = v;
            if (Array.isArray(saved[i]) && saved[i].includes(v)) c.checked = true;
            l.append(c, document.createTextNode(String(v)));
            row.append(l);
            return c;
          });
          read = () => boxes.filter((c) => c.checked).map((c) => Number(c.value));
        } else {
          const inp = document.createElement("input");
          inp.type = "text";
          inp.inputMode = "numeric";
          inp.autocomplete = "off";
          inp.setAttribute("aria-label", `Answer for step ${i + 1}`);
          if (saved[i] !== undefined) inp.value = saved[i];
          inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") check(); });
          row.append(inp);
          read = () => inp.value.trim();
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ws-check";
        btn.textContent = "Check";
        row.append(btn);

        const check = () => {
          const got = read();
          let ok;
          if (s.pick) ok = sameSet(got, s.answer);
          else {
            const n = /^-?\d+$/.test(got) ? Number(got) : NaN;
            ok = [].concat(s.answer).includes(n);
          }
          fb.hidden = false;
          fb.className = `ws-fb ${ok ? "is-ok" : "is-no"}`;
          fb.innerHTML = ok ? `<b>Right.</b> ${s.why || ""}` : `<b>Not yet.</b> ${s.hint || "Check your arithmetic and try again."}`;
          box.classList.toggle("is-done", ok);
          if (ok) saved[i] = got; else delete saved[i];
          save();
          update();
        };
        btn.addEventListener("click", check);

        if (saved[i] !== undefined) box.classList.add("is-done");
        box.append(label, row, fb);
        root.append(box);
      });

      const reset = document.createElement("button");
      reset.type = "button";
      reset.textContent = "Clear worksheet";
      reset.style.marginTop = "10px";
      reset.addEventListener("click", () => { saved = {}; save(); render(); });
      update();
      root.append(score, reset);
    };
    render();
  },
};
