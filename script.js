
const expInput = document.getElementById("exp");
const expOut = document.getElementById("exp_out");
if (expInput && expOut) {
  expOut.value = expInput.value;
  expInput.addEventListener("input", () => (expOut.value = expInput.value));
}


const resultsEl = document.getElementById("results");
if (resultsEl) {
  const params = new URLSearchParams(window.location.search);
  const map = {};


  for (const [k, v] of params.entries()) {
    if (map[k]) {
      if (Array.isArray(map[k])) map[k].push(v);
      else map[k] = [map[k], v];
    } else {
      map[k] = v;
    }
  }

  const entries = Object.entries(map);
  if (entries.length === 0) {
    resultsEl.innerHTML = `<p class="footnote">No values submitted. <a class="button" href="index.html">← Back to Form</a></p>`;
  } else {
    const rows = entries
      .map(([k, v]) => {
        const val = Array.isArray(v) ? v.join(", ") : v;
        return `<tr><th scope="row">${k}</th><td>${val}</td></tr>`;
      })
      .join("");
    resultsEl.innerHTML = `
      <section class="card">
        <h1>Form Submission Results</h1>
        <table>
          <thead><tr><th>Field</th><th>Value</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p class="footnote"><a class="button" href="index.html">← Back to Form</a></p>
      </section>
    `;
  }
}
