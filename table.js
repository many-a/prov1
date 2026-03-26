const table = document.getElementById("carsTable");
const tbody = table.querySelector("tbody");

function renderRows(data) {
  tbody.innerHTML = "";

  data.forEach(car => {
    const tr = document.createElement("tr");

    car.forEach(val => {
      const td = document.createElement("td");
      td.textContent = val ?? "—";
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

function getAllRowsData() {
  return carsData.map(c => [...c]);
}