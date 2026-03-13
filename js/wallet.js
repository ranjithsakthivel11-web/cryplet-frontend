const phrase = [
  "sunny","river","mountain","cloud","forest","bridge",
  "ocean","valley","stone","winter","garden","path"
];

function loadPhrase() {
  const grid = document.getElementById("phrase-grid");
  if (!grid) return;

  grid.innerHTML = phrase.map((w, i) => `
    <div class="bg-slate-50 p-4 rounded-xl border flex gap-3">
      <span class="text-slate-400 text-xs">${i+1}</span>
      <span class="font-bold">${w}</span>
    </div>
  `).join("");
}
