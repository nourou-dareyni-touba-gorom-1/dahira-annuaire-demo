const search = document.querySelector("#search");
const status = document.querySelector("#status");
const list = document.querySelector("#members");
const notice = document.querySelector("#notice");
let members = [];

function render() {
  const query = search.value.trim().toLocaleLowerCase("fr");
  const visible = members.filter(member =>
    member.nom.toLocaleLowerCase("fr").includes(query) && (!status.value || member.statut === status.value)
  );
  list.replaceChildren();
  notice.textContent = visible.length ? visible.length + " membre(s)" : "Aucun membre à afficher.";
  for (const member of visible) {
    const row = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = member.nom;
    const badge = document.createElement("span");
    badge.textContent = member.statut;
    row.append(name, badge);
    list.append(row);
  }
}

search.addEventListener("input", render);
status.addEventListener("change", render);
fetch("./membres.json", { cache: "no-store" })
  .then(response => { if (!response.ok) throw new Error(); return response.json(); })
  .then(data => { members = data; render(); })
  .catch(() => { notice.textContent = "Impossible de charger les membres."; });
