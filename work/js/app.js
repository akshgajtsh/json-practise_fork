document.addEventListener('DOMContentLoaded', function () {
    fetch('data/product.json')
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById('productTable');
            for (let i = 0; i < data.length; i++) {
                const table_data = data[i];
                const tr = document.createElement('tr');
                tr.innerHTML = `
                <td>${table_data.id}</td>
                <td>${table_data.name}</td>
                <td>${table_data.price}</td>
                <td>${table_data.description}</td>
                `;
                table.appendChild(tr);
            }
        })
        .catch(error => console.error('エラー：', error));
});