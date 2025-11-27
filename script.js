// =================== QUẢN LÝ SẢN PHẨM ===================
document.getElementById("productForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;

    let table = document.getElementById("productTable").querySelector("tbody");
    let rowCount = table.rows.length + 1;

    let row = table.insertRow();
    row.innerHTML = `
        <td>${rowCount}</td>
        <td>${name}</td>
        <td>${price}</td>
        <td><button class="delete-btn">Xóa</button></td>
    `;

    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
        updateSTT(table);
    });

    document.getElementById("productForm").reset();
});


// =================== QUẢN LÝ NGƯỜI DÙNG ===================
document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("userName").value;
    let email = document.getElementById("userEmail").value;

    let table = document.getElementById("userTable").querySelector("tbody");
    let rowCount = table.rows.length + 1;

    let row = table.insertRow();
    row.innerHTML = `
        <td>${rowCount}</td>
        <td>${name}</td>
        <td>${email}</td>
        <td><button class="delete-btn">Xóa</button></td>
    `;

    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
        updateSTT(table);
    });

    document.getElementById("userForm").reset();
});


// =================== HÀM CẬP NHẬT STT SAU KHI XÓA ===================
function updateSTT(table) {
    let rows = table.rows;
    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].innerText = i + 1;
    }
}
