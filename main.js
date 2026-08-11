/* =========================================================
   HyperWeb - Main JavaScript
   ========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    /*
     * أزرار التواصل
     *
     * لا نتدخل في روابط واتساب وفيسبوك من خلال JavaScript.
     * الروابط موجودة في index.html بصيغة HTTPS،
     * والمتصفح/النظام يقرر طريقة فتحها.
     */

    const whatsappButton =
        document.getElementById("whatsappButton");

    const facebookButton =
        document.getElementById("facebookButton");


    /*
     * التأكد من وجود الأزرار فقط.
     *
     * لا نستخدم:
     * preventDefault()
     * intent://
     * whatsapp://
     * fb://
     *
     * حتى لا نمنع الرابط الأصلي الموجود في HTML.
     */

    if (whatsappButton) {

        whatsappButton.setAttribute(
            "target",
            "_blank"
        );

        whatsappButton.setAttribute(
            "rel",
            "noopener noreferrer"
        );
    }


    if (facebookButton) {

        facebookButton.setAttribute(
            "target",
            "_blank"
        );

        facebookButton.setAttribute(
            "rel",
            "noopener noreferrer"
        );
    }

});