const superheroes = [
    { name: "Captain Marvel", strength: 97, age: 26 },
    { name: "Spider-Man", strength: 78, age: 16 },
    { name: "Iron Man", strength: 88, age: 48 },
    { name: "Thor", strength: 95, age: 1000 },
    { name: "Captain America", strength: 79, age: 137 },
    { name: "Black Panther", strength: 66, age: 53 },
    { name: "Yon-Rogg", strength: 73, age: 52 },
    { name: "Thanos", strength: 99, age: 1000 },
    { name: "Hulk", strength: 80, age: 49 },
];

let sortOrder = 'ASC';
let currentSortColumn = 'name';

function generateTable() {
    const tableBody = document.querySelector("#heroesTable tbody");
    tableBody.innerHTML = '';
    
    superheroes.forEach(hero => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${hero.name}</td>
            <td>${hero.strength}</td>
            <td>${hero.age}</td>
        `;
        tableBody.appendChild(row);
    });
}

function sortTable(column) {
    if (column === currentSortColumn) {
        sortOrder = sortOrder === 'ASC' ? 'DESC' : 'ASC';
    }
    else {
        currentSortColumn = column;
        sortOrder = 'ASC';
    }
    superheroes.sort((a, b) => {
        const aValue = a[column];
        const bValue = b[column];

        if (aValue < bValue) return sortOrder === 'ASC' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'ASC' ? 1 : -1;
        return 0;
    });
    generateTable();
    document.getElementById("notification").textContent = `Sorting by ${column}, order: ${sortOrder}`;
}

document.getElementById("nameHeader").addEventListener("click", () => sortTable('name'));
document.getElementById("strengthHeader").addEventListener("click", () => sortTable('strength'));
document.getElementById("ageHeader").addEventListener("click", () => sortTable('age'));

generateTable();
