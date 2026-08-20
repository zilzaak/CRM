/**
 * ==================================================================================================================================================
 * Reflection Inventory.js
 * ==================================================================================================================================================
 * @Author       : Md. Hoshen Mahmud Khan (SAIF)
 * @Support      : <http://the.reflection.it@gmail.com>
 * @Email        : <saif_hmk@live.com>
 * @createdDate  : 17.09.20
 * ==================================================================================================================================================
 **/

jQuery(document).on("click", ".addCustomer", function () {
    var alt = jQuery(this).attr("alt").split("/");
    var name = alt[0];
    var mobile = alt[1];
    var altContactNo = alt[2];
    var billingAddress = alt[3];
    var shippingAddress = alt[4];
    if (name != 'null') {
        jQuery("[name='Customer.name']").val("");
        jQuery("[name='Customer.name']").val(name);
    }
    if (mobile != 'null') {
        jQuery("[name='Customer.mobile']").val("");
        jQuery("[name='Customer.mobile']").val(mobile);
    }
    if (altContactNo != 'null') {
        jQuery("[name='Customer.altContactNo']").val("");
        jQuery("[name='Customer.altContactNo']").val(altContactNo);
    }
    if (billingAddress != 'null') {
        jQuery("[name='Customer.billingAddress']").val("");
        jQuery("[name='Customer.billingAddress']").val(billingAddress);
    }
    if (shippingAddress != 'null') {
        jQuery("[name='Customer.shippingAddress']").val("");
        jQuery("[name='Customer.shippingAddress']").val(shippingAddress);
    }
});
$(document).on("keyup", ".invProduct", function () {
    var label = '';
    var orgId = (jQuery("[name='Customer.organization.id']").val()) ? jQuery("[name='Customer.organization.id']").val() : '';
    jQuery(this).autocomplete({
        source: function (request, response) {
            jQuery.ajax({
                //url: "${g.createLink(controller:'saleOrderMst',action:'getJsonProduct')}",
                url: contextPath + "/saleOrderMst/getJsonProduct",
                dataType: 'json',
                beforeSend: function () {
                    jQuery('#product').attr("class", "product form-control ui-autocomplete-input ui-autocomplete-loading")
                },
                complete: function () {
                    jQuery('#product').attr("class", "product form-control ui-autocomplete-input")
                },
                data: {"term": request.term, "orgId": orgId},
                success: function (data) {
                    response(data);
                }
            })
        },
        select: function (e, ui) {
            jQuery(".invProduct").val('');
            jQuery(".invProduct").val(ui.item.label);
            label = jQuery(".invProduct").val();
            if (label != '') {
            }
        }
    });
});
$(document).on("change", ".invStore", function () {
    if ($(".invProduct").val() != "") {
        if ($(this).val())
            $.ajax({
                type: "POST",
                url: contextPath + "/ajaxHandler/getPresentStock",
                data: {
                    invProduct: $(".invProduct").val(),
                    invStore: $(this).val()
                },
                success: function (r) {
                    $(".quantity").val(r);
                }
            });
    }
    else alert("Please choose a product first...!");
});
$(document).on("click", ".btn-search-product", function () {
    addToCart();
});

function addToCart() {
    var productId = $("[name='invProduct']").val();
    var storeId = ($("[name='invStore']").val()) ? $("[name='invStore']").val() : '';
    var priceMstId = ($("#priceMstId").val()) ? $("#priceMstId").val() : '';
    var quantity = parseInt(($("[name='quantity']").val()) ? $("[name='quantity']").val() : 0);
    var message = "", title = "", focusId = "";

    if (productId == '') {
        $("#invProduct").focus();
        alert("Please input product name.");
    } else if (storeId == '') {
        $("#invStore_0").focus();
        alert("Please select store.");
    } else if (quantity == 0) {
        $("#quantity").focus();
        alert("Sorry, this product is out of stock...!");
    } else {
        $.ajax({
            type: "POST",
            dataType: "JSON",
            url: contextPath + "/saleOrderMst/addToCart",
            data: {
                "productId": productId,
                "priceMstId": priceMstId,
                "storeId": storeId
            },
            asyn: false,
            success: function (msg) {
                if (msg.message == 'OUT_OF_STOCK') {
                    alert("Item out of stock!");
                    $("tbody#cartBody").html("");
                    return false;
                } else if (msg.message == 'PRODUCT NOT FOUND') {
                    alert("PRODUCT NOT FOUND!");
                    $("tbody#cartBody").html("");
                    return false;
                } else {
                    //alert(msg.cartContent)
                    $("tbody#cartBody").html(msg.cartContent);
                    $("[name='sTotal']").val(msg.sTotal.toFixed(2));
                    $("[name='installationCharge']").val(msg.totalCharge.toFixed(2));
                    $("[name='totalInstlCharge']").val(msg.totalCharge.toFixed(2));
                    $("[name='gTotal']").val((parseFloat(msg.sTotal) + parseFloat(msg.totalCharge)).toFixed(2));
                    $("#SaleOrderMstRebate").val("0");
                    $("#SaleOrderMstRebatePer").val("0");

                    $("#invStore_0").val("");
                    $("#quantity").val("");
                    $("#invProduct").val("").focus();
                    $("#invProduct").focus();

                    calculateTotalInstallationCharge();
                    calculateTotalPrice();
                    calculateGrandTotalX();
                }
            },
            complete: function () {
                $("#srcProduct").val("").removeClass("required-border-cls").focus();
            }
        });
    }
    return true;
}

function addCustomerInfo(name, mobile, altContactNo, billingAddress, shippingAddress) {
    if (name != '') {
        jQuery("[name='Customer.name']").val("");
        jQuery("[name='Customer.name']").val(name);
    }
    if (mobile != '') {
        jQuery("[name='Customer.mobile']").val("");
        jQuery("[name='Customer.mobile']").val(mobile);
    }
    if (altContactNo != '') {
        jQuery("[name='Customer.altContactNo']").val("");
        jQuery("[name='Customer.altContactNo']").val(altContactNo);
    }
    if (billingAddress != '') {
        jQuery("[name='Customer.billingAddress']").val("");
        jQuery("[name='Customer.billingAddress']").val(billingAddress);
    }
    if (shippingAddress != '') {
        jQuery("[name='Customer.shippingAddress']").val("");
        jQuery("[name='Customer.shippingAddress']").val(shippingAddress);
    }
}