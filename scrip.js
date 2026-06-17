function payNow() {

    const transactionId =
        "TXN" +
        Date.now() +
        Math.floor(Math.random() * 1000);

    document.getElementById("transactionId").textContent =
        transactionId;

    document.getElementById("paymentDate").textContent =
        new Date().toLocaleString();

    document.getElementById("receiptOverlay").style.display =
        "flex";
}

window.onclick = function(event){

    const modal =
        document.getElementById("receiptOverlay");

    if(event.target === modal){
        modal.style.display = "none";
    }
}