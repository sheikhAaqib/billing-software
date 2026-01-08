let itemsSubTotal = 0;
let gstTotal = 0;
let appliedBillDiscountPercent = 0;
let editRow = null;

// invoice auto
document.getElementById("invoiceNo").value =
    "INV-" + Math.floor(Math.random() * 100000);
document.getElementById("invoiceDate").valueAsDate = new Date();

/* shortcuts */
let productName = document.getElementById("productName");
let priceInput = document.getElementById("price");
let quantityInput = document.getElementById("quantity");
let itemDiscountInput = document.getElementById("itemDiscount");
let billDiscountInput = document.getElementById("billDiscount");
let gstAllowedInput = document.getElementById("gstAllowed");
let gstRateInput = document.getElementById("gstRate");

let subTotalSpan = document.getElementById("total");
let gstSpan = document.getElementById("gst");
let billDiscountAmountSpan =
    document.getElementById("billDiscountAmount");
let grandTotalSpan = document.getElementById("grandTotal");
let billItems = document.getElementById("billItems");

function addItem() {
    let name = productName.value;
    let price = Number(priceInput.value);
    let qty = Number(quantityInput.value);
    let itemDiscountPercent = Number(itemDiscountInput.value) || 0;
    let gstAllowed = gstAllowedInput.checked;
    let gstRate = Number(gstRateInput.value) || 0;

    if (!name || price <= 0 || qty <= 0) {
        alert("Fill all fields correctly");
        return;
    }

    let baseTotal = price * qty;
    let discountAmount = (baseTotal * itemDiscountPercent) / 100;
    let itemTotal = baseTotal - discountAmount;
    let itemGST = gstAllowed ? (itemTotal * gstRate) / 100 : 0;

    if (editRow) {
        editRow.cells[0].innerText = name;
        editRow.cells[1].innerText = price;
        editRow.cells[2].innerText = qty;
        editRow.cells[3].innerText =
            itemDiscountPercent + "% (Rs " + discountAmount.toFixed(2) + ")";
        editRow.cells[4].innerText = itemTotal.toFixed(2);
        editRow.cells[5].innerText = itemGST.toFixed(2);

        editRow = null;
    } else {
        let row = billItems.insertRow();
        row.innerHTML = `
            <td>${name}</td>
            <td>${price}</td>
            <td>${qty}</td>
            <td>${itemDiscountPercent}% (Rs ${discountAmount.toFixed(2)})</td>
            <td>${itemTotal.toFixed(2)}</td>
            <td>${itemGST.toFixed(2)}</td>
            <td>
                <button onclick="editItem(this)">Edit</button>
                <button onclick="deleteItem(this)">Delete</button>
            </td>
        `;
    }

    recalculateFromTable();
    clearInputs();
}

function editItem(btn) {
    let row = btn.parentElement.parentElement;

    productName.value = row.cells[0].innerText;
    priceInput.value = row.cells[1].innerText;
    quantityInput.value = row.cells[2].innerText;

    let discountText = row.cells[3].innerText;
    itemDiscountInput.value =
        parseFloat(discountText.split("%")[0]) || 0;

    editRow = row;
}

function deleteItem(btn) {
    btn.parentElement.parentElement.remove();
    recalculateFromTable();
}

function recalculateFromTable() {
    let rows = billItems.querySelectorAll("tr");

    itemsSubTotal = 0;
    gstTotal = 0;

    rows.forEach(row => {
        itemsSubTotal += Number(row.cells[4].innerText);
        gstTotal += Number(row.cells[5].innerText);
    });

    updateTotals();
}

function applyBillDiscount() {
    appliedBillDiscountPercent =
        Number(billDiscountInput.value) || 0;

    if (appliedBillDiscountPercent > 100)
        appliedBillDiscountPercent = 100;

    updateTotals();
}

function updateTotals() {
    let billDiscountAmount =
        (itemsSubTotal * appliedBillDiscountPercent) / 100;

    let grandTotal =
        itemsSubTotal + gstTotal - billDiscountAmount;

    subTotalSpan.innerText = itemsSubTotal.toFixed(2);
    gstSpan.innerText = gstTotal.toFixed(2);
    billDiscountAmountSpan.innerText =
        "Rs " + billDiscountAmount.toFixed(2);
    grandTotalSpan.innerText = grandTotal.toFixed(2);
}

function clearInputs() {
    productName.value = "";
    priceInput.value = "";
    quantityInput.value = "";
    itemDiscountInput.value = "";
    gstAllowedInput.checked = false;
}

function printBill() {
    if (!customerName.value) {
        alert("Customer name required");
        return;
    }
    window.print();
}
