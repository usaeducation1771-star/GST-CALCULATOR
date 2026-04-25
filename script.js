function goToResult() {
  const amount = document.getElementById("amount").value;

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  localStorage.setItem("totalAmount", amount);
  window.location.href = "result.html";
}

function goBack() {
  window.location.href = "index.html";
}

window.onload = function () {
  const total = localStorage.getItem("totalAmount");

  if (document.getElementById("sgst")) {
    const n = parseFloat(total);

    const gst = (n * 5) / 105;
    const sgst = gst / 2;
    const cgst = gst / 2;
    const price = n - gst;

    document.getElementById("sgst").innerText = "SGST = ₹" + sgst.toFixed(2);
    document.getElementById("cgst").innerText = "CGST = ₹" + cgst.toFixed(2);
    document.getElementById("price").innerText = "Price = ₹" + price.toFixed(2);
  }
};