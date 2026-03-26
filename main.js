const filterForm = document.getElementById("filterForm");
const sortForm = document.getElementById("sortForm");

const filterBtn = document.getElementById("filterBtn");
const resetFilterBtn = document.getElementById("resetFilterBtn");

const sortBtn = document.getElementById("sortBtn");
const resetSortBtn = document.getElementById("resetSortBtn");

const sortLevel1 = document.getElementById("sortLevel1");
const sortLevel1Desc = document.getElementById("sortLevel1Desc");

let currentFilteredRows = [];
let baseFilteredRows = [];

headers.forEach((h, i) => {
  const opt = document.createElement("option");
  opt.value = i + 1;
  opt.textContent = h;
  sortLevel1.appendChild(opt);
});

filterBtn.onclick = applyFilter;
resetFilterBtn.onclick = resetFilter;

sortBtn.onclick = sortCurrentTable;

resetSortBtn.onclick = () => {
  resetSortFormOnly();
  renderRows(baseFilteredRows);
};

currentFilteredRows = getAllRowsData();
baseFilteredRows = currentFilteredRows;

renderRows(currentFilteredRows);