/**
 * ==================================================================================================================================================
 * Reflection Sales.Price.js
 * ==================================================================================================================================================
 * @Author       : Md. Hoshen Mahmud Khan (SAIF)
 * @Support      : <http://the.reflection.it@gmail.com>
 * @Email        : <saif_hmk@live.com>
 * @createdDate  : 17.09.20
 * ==================================================================================================================================================*/
$(document).on("keyup", "#installationCharge", function () {
    calculateInstallationCharge();
    calculateGrandTotalX();
});
$(document).on("keyup", "#adtInstlCharge", function () {
    calculateInstallationCharge();
    calculateGrandTotalX();
});
$(document).on("keyup", "#adjustInstlCharge", function () {
    calculateInstallationCharge();
    calculateGrandTotalX();
});
$(document).on("keyup", "#rebatePct", function () {
    var cBb = $(this).closest("div.box-body");
    calculateRebateAmountX(cBb);
    calculateGrandTotalX();
});
$(document).on("keyup", "#rebate", function () {
    var cBb = $(this).closest("div.box-body");
    calculateRebatePctX(cBb);
    calculateGrandTotalX();

});
function calculateTotalPrice() {
    var sTotal = 0;
    $(".itemFinalPrice").each(function () {
        sTotal += parseInt($(this).val());
    });
    $("#sTotal").val(sTotal);
    return sTotal;
}
function calculateGrandTotalX() {
    var cBb = $(this).closest("div.box-body");
    var sTotal = parseInt($("#sTotal").val() ? $("#sTotal").val() : "0");
    var totalInstlCharge = calculateInstallationCharge();
    var rebate = parseInt($("#rebate").val() ? $("#rebate").val() : "0");

    var gTotal = (sTotal + totalInstlCharge - rebate);
    $("#gTotal").val(gTotal);
    validateDues();
    return gTotal;
}
function calculateInstallationCharge() {
    var installationCharge = parseInt($("#installationCharge").val() ? $("#installationCharge").val() : "0");
    var adtInstlCharge     = parseInt($("#adtInstlCharge").val()     ? $("#adtInstlCharge").val()     : "0");
    var adjustInstlCharge  = parseInt($("#adjustInstlCharge").val()  ? $("#adjustInstlCharge").val()  : "0");
    var totalInstlCharge   = installationCharge + adtInstlCharge - adjustInstlCharge;
    $("#totalInstlCharge").val(totalInstlCharge);
    return totalInstlCharge;
}
function calculateRebatePctX(cBb) { //Caution: Don't change line order;
    var rebate    = $(cBb).find("#rebate").val() ? $(cBb).find("#rebate").val() : 0;
    var rebatePct = (( rebate/calculateTotalPrice()) * 100).toFixed(2);
    $(cBb).find("#rebatePct").val(rebatePct);
    return rebatePct;
}
function calculateRebateAmountX(cBb) { //Caution: Don't change line order;
    var rebatePct = parseInt($(cBb).find("#rebatePct").val() ? $(cBb).find("#rebatePct").val(): "0");
    var rebate    = ((calculateTotalPrice() * rebatePct) / 100);
    $(cBb).find("#rebate").val(rebate);
    return rebate;
}
/*==================================================================================================================================================*/