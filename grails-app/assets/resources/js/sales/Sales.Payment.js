/**
 * ==================================================================================================================================================
 * Reflection Sales.Payment.js
 * ==================================================================================================================================================
 * @Author       : Md. Hoshen Mahmud Khan (SAIF)
 * @Support      : <http://the.reflection.it@gmail.com>
 * @Email        : <saif_hmk@live.com>
 * @createdDate  : 17.09.20
 * ==================================================================================================================================================*/
$(document).on("keyup", ".advanceAmount", function () {
    validateDues();
});
$(document).on("keyup", ".receivedAmount", function () {
    validateDues();
});
$(document).on("keyup", ".cardAmount", function () {
    validateDues();
});
$(document).on("keyup", ".payOrderAmount", function () {
    validateDues();
});
$(document).on("change", "#paymentMethod", function () {
    validatePaymentMethod();
});
$(document).ready(function () {
    validatePaymentMethod();
});
function validatePaymentMethod() {
    var paymentMethod = $("#paymentMethod :selected").text().toUpperCase();
    if (paymentMethod.indexOf("CASH & CARD") > -1) {
        invalidatePaymentDetails();
        $("#receivedAmount").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#accBank").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderAmount").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderDate").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#cardPayment").attr("disabled", false).show();
        validateRequiredFields();
    }
    else if (paymentMethod.indexOf("CARD") > -1) {
        invalidatePaymentDetails();
        $("#receivedAmount").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#accBank").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderAmount").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderDate").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#cardPayment").attr("disabled", false).show();
        validateRequiredFields();
    }
    else if (paymentMethod.indexOf("CHEQUE") > -1) {
        invalidatePaymentDetails();
        $("#receivedAmount").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        // $("#receivedAmount").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#accBank").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#payOrderAmount").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#payOrderDate").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#cardPayment").attr("disabled", true).hide();
        inValidateRequiredFields();
    }
    else{
        invalidatePaymentDetails();
        $("#receivedAmount").attr("disabled", false).attr("required", true).siblings("label").addClass("required").parent().parent().show();
        $("#accBank").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderAmount").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#payOrderDate").attr("disabled", true).attr("required", false).siblings("label").removeClass("required").parent().parent().hide();
        $("#cardPayment").attr("disabled", true).hide();
        inValidateRequiredFields();
    }
}
function validateDues() {
    var gTotal         = parseInt($("#gTotal").val() ? $("#gTotal").val() : "0");
    var advanceAmount  = parseInt($(".advanceAmount").val() ? $(".advanceAmount").val() : "0");
    var receivedAmount = parseInt($(".receivedAmount").val() ? $(".receivedAmount").val() : "0");
    var payOrderAmount = parseInt($(".payOrderAmount").val() ? $(".payOrderAmount").val() : "0");
    var cardAmount     = validateCardAmount();
    var dueAmount      = (gTotal - advanceAmount - receivedAmount - cardAmount - payOrderAmount);
    $(".dueAmount").val(dueAmount);
}
function validateCardAmount() {
    var cardAmount = 0;
    $(".cardAmount").each(function () {
        cardAmount += parseInt($(this).val() ? $(this).val() : "0");
    });
    return cardAmount;
}
function validateRequiredFields() {
    $("#cardPayment .required").each(function () {
        $(this).attr("required", true).attr("disabled", false);
    });
}
function inValidateRequiredFields() {
    $("#cardPayment .required").each(function () {
        $(this).attr("required", true).attr("disabled", true);
    });
}
function invalidatePaymentDetails() {
    $("#receivedAmount").val(0);
    $("#accBank").val(0);
    $("#payOrderAmount").val(0);
    $("#payOrderDate").val("");
    $(".cardAmount").each(function () {
        $(this).val(0);
        $(this).closest("tr").find(".bankCharge").val(0);
    });
    validateDues();
}
/*==================================================================================================================================================*/