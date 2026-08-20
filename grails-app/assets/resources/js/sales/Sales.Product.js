/**
 * ==================================================================================================================================================
 * Reflection Sales.Product.js
 * ==================================================================================================================================================
 * @Author       : Md. Hoshen Mahmud Khan (SAIF)
 * @Support      : <http://the.reflection.it@gmail.com>
 * @Email        : <saif_hmk@live.com>
 * @createdDate  : 17.09.20
 * ==================================================================================================================================================*/
$(document).on("keyup", ".itemQty", function () {
    var cTr = $(this).closest("tr");
    validateSaleQty(cTr);
    calculateLineTotalX(cTr);
    calculateTotalPrice();
    calculateTotalInstallationCharge();
    calculateGrandTotalX();
});
$(document).on("keyup", ".itemAmount", function () {
    var cTr = $(this).closest("tr");
    calculateLineTotalX(cTr);
    calculateTotalPrice();
    calculateGrandTotalX();
});
$(document).on("focusout", ".itemAmount", function () {
    var cTr = $(this).closest("tr");
    validateUnitePrice(cTr);
});
$(document).on("keyup", ".lineRebatePct", function () {
    var cTr = $(this).closest("tr");
    calculateLineRebateAmountX(cTr);
    calculateLineTotalX(cTr);
    calculateTotalPrice();
    calculateGrandTotalX();
});
$(document).on("keyup", ".lineRebateAmount", function () {
    var cTr = $(this).closest("tr");
    calculateLineRebatePctX(cTr);
    calculateLineTotalX(cTr);
    calculateTotalPrice();
    calculateGrandTotalX();
});
$(document).on("click", ".withInstallation", function () {
    calculateTotalInstallationCharge();
    calculateTotalPrice();
    calculateGrandTotalX();
});
function validateSaleQty(cTr) {
    var itemQty      = cTr.find(".itemQty").val() ? cTr.find(".itemQty").val() : 0;
    var presentStock = cTr.find(".presentStock").val() ? cTr.find(".presentStock").val() : 0;
    if(parseInt(itemQty) == 0){
        alert("Please sale at least 1 product or remove this row...!");
    }
    else if(parseInt(itemQty) > parseInt(presentStock)){
        cTr.find(".itemQty").val(0);
        cTr.find(".itemQty").focus();
        alert("Please enter a valid quantity...")
    }
}
function validateUnitePrice(cTr) {
    var itemRate   = cTr.find(".itemRate").val()   ? cTr.find(".itemRate").val()  : 0;
    var itemAmount = cTr.find(".itemAmount").val() ? cTr.find(".itemAmount").val(): 0;
    if(parseInt(itemAmount) == 0){
        alert("Please provide item amount or remove this row...!");
    }
    else if(parseInt(itemAmount) < parseInt(itemRate)){
        cTr.find(".itemAmount").val(itemRate);
        cTr.find(".itemAmount").focus();
        alert("Please enter a valid amount...")
    }
}
function validateForm() {
    $(".withInstallation").each(function () {
        var cTr = $(this).closest("tr");
        validateSaleQty(cTr);
        validateUnitePrice(cTr);
    });
    calculateTotalPrice();
    calculateGrandTotalX();
}
function calculateLineRebatePctX(cTr) { //Caution: Don't change line order;
    var itemQty          = $(cTr).find(".itemQty").val()          ? $(cTr).find(".itemQty").val()          : 0;
    var lineRebateAmount = $(cTr).find(".lineRebateAmount").val() ? $(cTr).find(".lineRebateAmount").val() : 0;
    var lineRebatePct    = (lineRebateAmount/(getProductPrice(cTr) * itemQty)) * 100;
    $(cTr).find(".lineRebatePct").val(lineRebatePct);
    return lineRebatePct;
}
function calculateLineRebateAmountX(cTr) { //Caution: Don't change line order;
    var itemQty          = $(cTr).find(".itemQty").val()          ? $(cTr).find(".itemQty").val()          : 0;
    var lineRebatePct    = $(cTr).find(".lineRebatePct").val()    ? $(cTr).find(".lineRebatePct").val()    : 0;
    var lineRebateAmount = (getProductPrice(cTr) * lineRebatePct * itemQty) / 100;
    $(cTr).find(".lineRebateAmount").val(lineRebateAmount);
    return lineRebateAmount;
}
function calculateLineTotalX(cTr) { //Caution: Don't change line order; //sp=(qty*price)-discAmnt;
    var itemQty          = $(cTr).find(".itemQty").val()          ? $(cTr).find(".itemQty").val()          : 0;
    var lineRebateAmount = calculateLineRebateAmountX(cTr);                                                     //discount amount
    var itemFinalPrice   = ((itemQty * getProductPrice(cTr)) - lineRebateAmount);
    $(cTr).find(".itemFinalPrice").val(itemFinalPrice).siblings("input:hidden").val(itemFinalPrice);
    return itemFinalPrice;
}
function calculateTotalInstallationCharge() {
    var totalInstallationCharge = 0;
    $(".installationCharge").each(function () {
        var cTr = $(this).closest("tr"), itemQty = cTr.find(".itemQty").val(), installationCharge = $(this).val() ? $(this).val() : 0;
        if(cTr.find(".withInstallation").is(":checked"))
            totalInstallationCharge += installationCharge * (itemQty ? itemQty : 0);
    });
    $("#installationCharge").val(totalInstallationCharge);
    return totalInstallationCharge;
}
function getProductPrice(cTr) {
    var itemAmount       = $(cTr).find(".itemAmount").val()       ? $(cTr).find(".itemAmount").val()       : 0; //price
    var itemRate         = $(cTr).find(".itemRate").val()         ? $(cTr).find(".itemRate").val()         : 0;
    return (itemAmount ? itemAmount : itemRate);
}
/*==================================================================================================================================================*/