// All inputs are whole units. At the upper limits, every product fits safely
// in an exact integer. Round packed units up and available hours down.
(() => {
  const panel = document.getElementById("winter-controls");
  if (!panel) return;
  const inputs = Array.from(panel.querySelectorAll('input[type="number"]'));
  const generator = panel.querySelector('input[type="checkbox"]');
  const limit = panel.querySelector('[name="limit"]');
  const summary = panel.querySelector('[role="status"]');
  const items = panel.querySelectorAll(".winter-item");

  const share = panel.querySelector("#winter-share");
  const field = share.querySelector("input");
  const warning = panel.querySelector("#winter-warning");
  const prefix = "#winter-plan=";
  field.addEventListener("click", () => field.select());

  function update() {
    warning.hidden = true;
    limit.disabled = !generator.checked;
    limit.parentElement.hidden = !generator.checked;
    const errors = inputs.filter(input => !input.disabled && !input.validity.valid);
    inputs.forEach(input => input.setAttribute("aria-invalid", String(errors.includes(input))));
    share.hidden = panel.querySelector("#winter-help").hidden = errors.length > 0;
    field.value = "";
    if (errors.length) {
      summary.textContent = "Check " + errors.map(i => i.labels[0].textContent.trim()).join(", ") +
        ". Use whole numbers up to 10,000. Trip length and daily use must be at least 1. Other values can start at 0.";
      items.forEach(el => el.textContent = "");
      return;
    }

    const [trip, delay, foodRate, food, waterRate, water] = inputs.map(i => i.valueAsNumber);
    field.value = document.querySelector('link[rel="canonical"]').href + prefix +
      inputs.filter(i => !i.disabled).map(i => i.valueAsNumber).join(",");
    const total = trip + delay;
    const budgets = [
      { name: "Food", rate: foodRate, packed: food },
      { name: "Water", rate: waterRate, packed: water }
    ];
    budgets.forEach(({name, rate, packed}, i) => {
      const need = Math.ceil(rate * total / 24);
      const gap = need - packed;
      const action = gap > 0 ? "pack " + gap + " more" :
        gap === 0 ? "exactly enough" : (packed - need) + " extra";
      items[i].textContent = name + " · " + need + " required · " + action;
    });
    const caps = budgets.map(b => ({name: b.name.toLowerCase(), hours: Math.floor(b.packed * 24 / b.rate)}));
    if (generator.checked) caps.push({name: "generator reserve", hours: limit.valueAsNumber});
    const cutoff = Math.min(...caps.map(c => c.hours));
    const constraints = caps.filter(c => c.hours === cutoff).map(c => c.name).join(" and ");
    const advice = total <= cutoff ? "Both legs and the delay fit." :
      trip > cutoff ? "Even the round trip alone exceeds the budget." : "The trip fits only with a shorter delay.";
    summary.textContent = total + " h planned · " + cutoff + " h available. " + advice +
      " First limit in whole hours — " + constraints + ". " +
      (trip <= cutoff ? "Maximum delay with this pack: " + (cutoff - trip) + " h." :
        "Shorten the round trip by at least " + (trip - cutoff) + " h before adding a delay.") +
      (generator.checked && total > limit.valueAsNumber ?
        " The plan exceeds the generator window by " + (total - limit.valueAsNumber) + " h." : "");
  }

  panel.addEventListener("input", update);
  panel.querySelector("button").addEventListener("click", () => {
    inputs.forEach(i => i.value = i.defaultValue);
    generator.checked = generator.defaultChecked;
    update();
  });
  update();
  panel.hidden = false;

  function restorePlan() {
    if (!location.hash.startsWith(prefix)) return;
    const payload = location.hash.slice(prefix.length);
    const parts = payload.length <= 41 ? payload.split(",") : [];
    // Six entries omit power. Validate every field before replacing any input.
    if ((parts.length !== 6 && parts.length !== 7) || parts.some((part, i) =>
      !/^(0|[1-9][0-9]{0,4})$/.test(part) ||
      Number(part) < Number(inputs[i].min) || Number(part) > Number(inputs[i].max))) {
      warning.textContent = "Invalid supply link. The current numbers have not changed.";
      warning.hidden = false;
    } else {
      parts.forEach((part, i) => inputs[i].value = part);
      generator.checked = parts.length === 7;
      if (!generator.checked) limit.value = limit.defaultValue;
      update();
    }
    document.getElementById("winter-plan").scrollIntoView();
  }
  window.addEventListener("hashchange", restorePlan);
  restorePlan();
})();
