/* =========================================================
   HyperWeb - Form JavaScript
   Part 1: Configuration & Initial Setup
   ========================================================= */

"use strict";


/* =========================================================
   EmailJS Configuration
   ========================================================= */

const EMAILJS_PUBLIC_KEY = "S7X3Wl5VSl1w3QlgS";

const EMAILJS_SERVICE_ID = "webrequest_gmail";

const EMAILJS_TEMPLATE_ID = "template_izl8lp";


/* =========================================================
   DOM Elements
   ========================================================= */

const websiteRequestForm =
    document.getElementById("websiteRequestForm");


const submitRequestButton =
    document.getElementById("submitRequest");


const formStatus =
    document.getElementById("formStatus");


const requestDate =
    document.getElementById("requestDate");

/* =========================================================
   Initial Setup
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /*
     * وضع تاريخ اليوم تلقائيًا في خانة التاريخ.
     */

    if (requestDate) {

        const today = new Date();

        const year =
            today.getFullYear();

        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                today.getDate()
            ).padStart(2, "0");

        requestDate.value =
            `${year}-${month}-${day}`;

    }


    /*
     * تجهيز عرض الملفات عند اختيارها.
     */

});
/* =========================================================
   Part 2: File Selection
   ========================================================= */

/* =========================================================
   Part 3: Form Data Helpers
   ========================================================= */


/**
 * الحصول على قيمة Radio Button محددة.
 */
function getRadioValue(name) {

    const selected =
        document.querySelector(
            `input[name="${name}"]:checked`
        );


    return selected
        ? selected.value
        : "لم يتم التحديد";
}


/**
 * الحصول على جميع قيم Checkbox
 * التي قام العميل باختيارها.
 */
function getCheckboxValues(name) {

    const selected =
        document.querySelectorAll(
            `input[name="${name}"]:checked`
        );


    if (!selected.length) {
        return "لم يتم اختيار أي عنصر";
    }


    return Array.from(selected)
        .map(
            (checkbox) => checkbox.value
        )
        .join("، ");

}


/**
 * الحصول على قيمة عنصر نصي.
 */
function getFieldValue(id) {

    const element =
        document.getElementById(id);


    if (!element) {
        return "";
    }


    return element.value.trim();

}


/**
 * تجهيز جميع بيانات الاستمارة.
 */
function collectFormData() {

    return {

        /* ---------- Personal Information ---------- */

        fullName:
            getFieldValue("fullName"),

        phone:
            getFieldValue("phone"),

        email:
            getFieldValue("email"),

        companyName:
            getFieldValue("companyName"),

        location:
            getFieldValue("location"),


        /* ---------- Project Information ---------- */

        projectName:
            getFieldValue("projectName"),

        websiteType:
            getRadioValue("websiteType"),

        otherWebsiteType:
            getFieldValue("otherWebsiteType"),

        hasDomain:
            getRadioValue("hasDomain"),

        domainName:
            getFieldValue("domainName"),


        /* ---------- Website Goal ---------- */

        websiteGoal:
            getFieldValue("websiteGoal"),

        targetAudience:
            getFieldValue("targetAudience"),

        hasSimilarWebsite:
            getRadioValue("hasSimilarWebsite"),

        similarWebsite:
            getFieldValue("similarWebsite"),


        /* ---------- Pages ---------- */

        pages:
            getCheckboxValues("pages[]"),

        additionalPages:
            getFieldValue("additionalPages"),


        /* ---------- Features ---------- */

        features:
            getCheckboxValues("features[]"),

        customFeature:
            getFieldValue("customFeature"),


        /* ---------- Design ---------- */

        designStyle:
            getRadioValue("designStyle"),

        preferredColors:
            getFieldValue("preferredColors"),

        hasLogo:
            getRadioValue("hasLogo"),

        hasVisualIdentity:
            getRadioValue("hasVisualIdentity"),

        designInspiration:
            getFieldValue("designInspiration"),


        /* ---------- Languages ---------- */

        languages:
            getCheckboxValues("languages[]"),

        otherLanguage:
            getFieldValue("otherLanguage"),

        responsive:
            getRadioValue("responsive"),


        /* ---------- Content ---------- */

        contentStatus:
            getRadioValue("contentStatus"),

        providedContent:
            getCheckboxValues("providedContent[]"),


        /* ---------- Hosting & Domain ---------- */

        hasHosting:
            getRadioValue("hasHosting"),

        hasDomainHosting:
            getRadioValue("hasDomainHosting"),

        launchWebsite:
            getRadioValue("launchWebsite"),


        /* ---------- Delivery ---------- */

        deliveryTime:
            getRadioValue("deliveryTime"),

        deadline:
            getFieldValue("deadline"),


        /* ---------- Maintenance ---------- */

        maintenance:
            getCheckboxValues("maintenance[]"),


        /* ---------- Additional Information ---------- */

        additionalInformation:
            getFieldValue("additionalInformation"),


        /* ---------- Confirmation ---------- */

        confirmationName:
            getFieldValue("confirmationName"),

        requestDate:
            getFieldValue("requestDate"),

        signature:
            getFieldValue("signature")

    };

}
/* =========================================================
   Part 4: Validation & Email Data
   ========================================================= */


/**
 * إظهار رسالة حالة النموذج.
 */
function setFormStatus(message, type = "") {

    if (!formStatus) {
        return;
    }


    formStatus.textContent = message;

    formStatus.className = "form-status";


    if (type) {
        formStatus.classList.add(type);
    }

}


/**
 * التحقق من البيانات الأساسية المطلوبة.
 */
function validateFormData(data) {

    if (!data.fullName) {

        return {
            valid: false,
            message: "من فضلك اكتب الاسم الكامل."
        };

    }


    if (!data.phone) {

        return {
            valid: false,
            message: "من فضلك اكتب رقم الهاتف أو واتساب."
        };

    }


    if (!data.email) {

        return {
            valid: false,
            message: "من فضلك اكتب البريد الإلكتروني."
        };

    }


    if (!data.projectName) {

        return {
            valid: false,
            message: "من فضلك اكتب اسم الموقع أو المشروع."
        };

    }


    if (
        !data.confirmationName
    ) {

        return {
            valid: false,
            message: "من فضلك اكتب الاسم في قسم تأكيد الطلب."
        };

    }


    if (!data.requestDate) {

        return {
            valid: false,
            message: "من فضلك حدد تاريخ الطلب."
        };

    }


    return {
        valid: true,
        message: ""
    };

}


/**
 * تجهيز البيانات التي سيتم إرسالها إلى قالب EmailJS.
 *
 * أسماء المتغيرات هنا يجب أن تتطابق مع المتغيرات
 * الموجودة داخل Template الخاص بـ EmailJS.
 */
function prepareEmailData(data) {

    return {

        fullName:
            data.fullName,

        phone:
            data.phone,

        email:
            data.email,

        companyName:
            data.companyName || "غير محدد",

        location:
            data.location || "غير محدد",


        projectName:
            data.projectName || "غير محدد",

        websiteType:
            data.websiteType || "غير محدد",

        otherWebsiteType:
            data.otherWebsiteType || "غير محدد",

        hasDomain:
            data.hasDomain || "غير محدد",

        domainName:
            data.domainName || "غير محدد",


        websiteGoal:
            data.websiteGoal || "غير محدد",

        targetAudience:
            data.targetAudience || "غير محدد",

        hasSimilarWebsite:
            data.hasSimilarWebsite || "غير محدد",

        similarWebsite:
            data.similarWebsite || "غير محدد",


        pages:
            data.pages || "غير محدد",

        additionalPages:
            data.additionalPages || "غير محدد",


        features:
            data.features || "غير محدد",

        customFeature:
            data.customFeature || "غير محدد",


        designStyle:
            data.designStyle || "غير محدد",

        preferredColors:
            data.preferredColors || "غير محدد",

        hasLogo:
            data.hasLogo || "غير محدد",

        hasVisualIdentity:
            data.hasVisualIdentity || "غير محدد",

        designInspiration:
            data.designInspiration || "غير محدد",


        languages:
            data.languages || "غير محدد",

        otherLanguage:
            data.otherLanguage || "غير محدد",

        responsive:
            data.responsive || "غير محدد",


        contentStatus:
            data.contentStatus || "غير محدد",

        providedContent:
            data.providedContent || "غير محدد",


        hasHosting:
            data.hasHosting || "غير محدد",

        hasDomainHosting:
            data.hasDomainHosting || "غير محدد",

        launchWebsite:
            data.launchWebsite || "غير محدد",


        deliveryTime:
            data.deliveryTime || "غير محدد",

        deadline:
            data.deadline || "غير محدد",


        maintenance:
            data.maintenance || "غير محدد",


        additionalInformation:
            data.additionalInformation || "غير محدد",


        confirmationName:
            data.confirmationName,

        requestDate:
            data.requestDate,

        signature:
            data.signature || "غير محدد"

    };

}
/* =========================================================
   Part 5: EmailJS Submission
   ========================================================= */


/**
 * تفعيل EmailJS بالمفتاح العام.
 */
function initializeEmailJS() {

    if (
        typeof emailjs === "undefined"
    ) {

        console.error(
            "EmailJS library is not loaded."
        );

        return false;
    }


    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });


    return true;

}


/**
 * تغيير حالة زر الإرسال أثناء العملية.
 */
function setSubmitLoading(isLoading) {

    if (!submitRequestButton) {
        return;
    }


    submitRequestButton.disabled =
        isLoading;


    if (isLoading) {

        submitRequestButton.classList.add(
            "is-loading"
        );

    } else {

        submitRequestButton.classList.remove(
            "is-loading"
        );

    }

}


/**
 * إرسال الطلب.
 */
async function submitWebsiteRequest() {

    if (!websiteRequestForm) {
        return;
    }


    const data =
        collectFormData();


    const validation =
        validateFormData(data);


    if (!validation.valid) {

        setFormStatus(
            validation.message,
            "error"
        );

        return;
    }


    const emailData =
        prepareEmailData(data);


    setSubmitLoading(true);


    setFormStatus(
        "جاري إرسال طلبك، برجاء الانتظار..."
    );


    try {

        if (
            typeof emailjs === "undefined"
        ) {

            throw new Error(
                "EmailJS library is not available."
            );

        }


        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            emailData
        );


        setFormStatus(
            "تم إرسال طلبك بنجاح. سيتم التواصل معك قريبًا.",
            "success"
        );


        /*
         * منع إعادة إرسال الطلب بالضغط المتكرر.
         */

        submitRequestButton.disabled = true;


        /*
         * نقل المستخدم إلى رسالة ما بعد الإرسال.
         */

        const afterSubmitSection =
            document.querySelector(
                ".after-submit-section"
            );


        if (afterSubmitSection) {

            setTimeout(() => {

                afterSubmitSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 400);

        }


    } catch (error) {

        console.error(
            "HyperWeb form submission error:",
            error
        );


        setFormStatus(
            "حدث خطأ أثناء إرسال الطلب. برجاء المحاولة مرة أخرى.",
            "error"
        );


        setSubmitLoading(false);

    }

}


/* =========================================================
   Form Submit Event
   ========================================================= */

if (websiteRequestForm) {

    websiteRequestForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            submitWebsiteRequest();

        }
    );

}


/* =========================================================
   Initialize EmailJS
   ========================================================= */

initializeEmailJS();