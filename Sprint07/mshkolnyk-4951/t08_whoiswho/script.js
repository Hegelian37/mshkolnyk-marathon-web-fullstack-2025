let originalData = [];
let headers = [];
let activeCycle = { column: null, index: null, values: [] };

document.getElementById('uploadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const response = await fetch('/upload', {
        method: 'POST',
        body: formData
    });
    const data = await response.json();
    originalData = data;
    headers = Object.keys(data[0]);
    activeCycle = { column: null, index: null, values: [] };

    renderColumnSelector();
    renderTable(originalData);
});

function renderColumnSelector() {
    let container = document.getElementById('columnSelectorContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'columnSelectorContainer';
        container.style.margin = '10px 0';

        const label = document.createElement('label');
        label.textContent = 'Cycle column: ';
        container.appendChild(label);

        const select = document.createElement('select');
        select.id = 'columnSelector';
        select.style.marginRight = '10px';
        container.appendChild(select);

        const cycleBtn = document.createElement('button');
        cycleBtn.textContent = 'Cycle Value';
        cycleBtn.addEventListener('click', () => {
            const column = document.getElementById('columnSelector').value;
            startOrCycleColumn(column);
        });
        container.appendChild(cycleBtn);

        document.body.insertBefore(container, document.getElementById('csvTable'));
    }

    const select = document.getElementById('columnSelector');
    select.innerHTML = '';
    headers.forEach(h => {
        const option = document.createElement('option');
        option.value = h;
        option.textContent = h;
        select.appendChild(option);
    });
}

function renderTable(data) {
    const table = document.getElementById('csvTable');
    table.innerHTML = '';

    const headerRow = document.createElement('tr');
    headers.forEach(h => {
    const th = document.createElement('th');
    th.textContent = h;
    th.style.cursor = 'pointer';

    // Indicate active cycle column
    if (activeCycle.column === h && activeCycle.index !== null) {
        th.textContent += ` ⟳ ${activeCycle.values[activeCycle.index]}`;
    }

    th.addEventListener('click', () => startOrCycleColumn(h));
    headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    data.forEach(row => {
        const tr = document.createElement('tr');
        headers.forEach(h => {
            const td = document.createElement('td');
            td.textContent = row[h];
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });
}

function startOrCycleColumn(header) {
    // Sync selector dropdown to this header
    document.getElementById('columnSelector').value = header;

    // First time selecting this column
    if (activeCycle.column !== header) {
        const uniqueVals = [...new Set(originalData.map(row => row[header]))];
        activeCycle = { column: header, index: 0, values: uniqueVals };
    } else {
        // Cycle to next value
        activeCycle.index++;
        if (activeCycle.index >= activeCycle.values.length) {
            // Reset cycle
            activeCycle = { column: null, index: null, values: [] };
            renderTable(originalData);
            return;
        }
    }

    const priorityVal = activeCycle.values[activeCycle.index];
    const dataCopy = [...originalData];

    dataCopy.sort((a, b) => {
        const aMatch = a[header] === priorityVal ? 0 : 1;
        const bMatch = b[header] === priorityVal ? 0 : 1;
        return aMatch - bMatch;
    });

    renderTable(dataCopy);
}
