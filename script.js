"use strict";

// ======================================
// BACKEND CONFIGURATION
// ======================================

const API_BASE_URL = "http://localhost:8080/api";
const STORAGE_KEY = "chiSystemUser";

// ======================================
// ELEMENTS
// ======================================

const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");

const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

const loginForm = document.getElementById("loginForm");
const loginName = document.getElementById("loginName");
const loginPassword = document.getElementById("loginPassword");

const registerForm = document.getElementById("registerForm");

const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const menuButton = document.getElementById("menuButton");

const messageModal = document.getElementById("messageModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");

let currentUser = null;
let currentLang = "en";
let currentCourse = null;

// ======================================
// TRANSLATIONS
// ======================================

const translations = {
    en: {
        loginErrorTitle: "Login Failed",
        loginErrorMessage: "Invalid username or password.",
        registerSuccessTitle: "Registration Successful",
        registerSuccessMessage: "Your account has been created. You can now sign in.",
        registerErrorTitle: "Registration Failed",
        loginRequiredTitle: "Required Fields",
        loginRequiredMessage: "Please enter your username and password.",
        registerRequiredMessage: "Please complete all required fields.",
        connectionTitle: "Connection Error",
        connectionMessage: "Cannot connect to the server. Make sure Spring Boot is running on port 8080.",
        noSheets: "No worksheets available yet",
        noSheetsText: "Worksheets have not been added to this course yet.",
        noAbsence: "No absence records available",
        noAbsenceText: "There are no absence records available at the moment.",
        pdfTitle: "Course Book PDF",
        pdfDescription: "Course book",
        openPdf: "Open PDF",
        pdfMissing: "PDF file not found. Make sure the pdfs folder is next to index.html.",
        suspended: "Course registration is not connected yet.",
        logoutTitle: "Logged Out",
        logoutMessage: "You have been logged out successfully."
    },

    ar: {
        loginErrorTitle: "فشل تسجيل الدخول",
        loginErrorMessage: "اسم المستخدم أو كلمة المرور غير صحيحة.",
        registerSuccessTitle: "تم إنشاء الحساب",
        registerSuccessMessage: "تم إنشاء حسابك بنجاح. يمكنك تسجيل الدخول الآن.",
        registerErrorTitle: "فشل إنشاء الحساب",
        loginRequiredTitle: "خانات مطلوبة",
        loginRequiredMessage: "أدخل اسم المستخدم وكلمة المرور.",
        registerRequiredMessage: "من فضلك أكمل جميع البيانات المطلوبة.",
        connectionTitle: "خطأ في الاتصال",
        connectionMessage: "تعذر الاتصال بالسيرفر. تأكد أن Spring Boot يعمل على المنفذ 8080.",
        noSheets: "لا توجد شيتات حتى الآن",
        noSheetsText: "لم تتم إضافة شيتات لهذه المادة حتى الآن.",
        noAbsence: "لا توجد سجلات غياب",
        noAbsenceText: "لا توجد سجلات غياب متاحة في الوقت الحالي.",
        pdfTitle: "ملف المادة PDF",
        pdfDescription: "ملف المادة",
        openPdf: "فتح ملف PDF",
        pdfMissing: "ملف PDF غير موجود. تأكد من وجود مجلد pdfs بجانب index.html.",
        suspended: "خدمة تسجيل المواد غير مربوطة حاليًا.",
        logoutTitle: "تسجيل الخروج",
        logoutMessage: "تم تسجيل خروجك بنجاح."
    }
};

// ======================================
// COURSE DATA
// ======================================

const courses = [
    {
        id: "software_engineering",
        name: "Software Engineering",
        arabicName: "هندسة البرمجيات",
        icon: "⌘",
        pdf: "pdfs/software_engineering.pdf"
    },
    {
        id: "artificial_intelligence",
        name: "Artificial Intelligence",
        arabicName: "الذكاء الاصطناعي",
        icon: "✧",
        pdf: "pdfs/artificial_intelligence.pdf"
    },
    {
        id: "database_systems",
        name: "Database Systems",
        arabicName: "قواعد البيانات",
        icon: "▤",
        pdf: "pdfs/database_systems.pdf"
    },
    {
        id: "web_application_development",
        name: "Web Application Development",
        arabicName: "تطوير تطبيقات الويب",
        icon: "⌘",
        pdf: "pdfs/web_application_development.pdf"
    },
    {
        id: "mobile_application_development",
        name: "Mobile Application Development",
        arabicName: "تطبيقات الهاتف",
        icon: "▣",
        pdf: "pdfs/mobile_application_development.pdf"
    },
    {
        id: "information_security",
        name: "Information Security",
        arabicName: "أمن المعلومات",
        icon: "⬡",
        pdf: "pdfs/information_security.pdf"
    }
];

// ======================================
// API HELPER
// ======================================

async function apiRequest(endpoint, method = "GET", data = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    let response;

    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    } catch (error) {
        throw new Error(translations[currentLang].connectionMessage);
    }

    const responseText = await response.text();

    let result = {};

    if (responseText) {
        try {
            result = JSON.parse(responseText);
        } catch (error) {
            result = { message: responseText };
        }
    }

    if (!response.ok) {
        throw new Error(
            result.message ||
            result.error ||
            `Server error: ${response.status}`
        );
    }

    return result;
}

// ======================================
// MODAL
// ======================================

function showMessage(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    messageModal.classList.remove("hidden");
}

function closeMessage() {
    messageModal.classList.add("hidden");
}

document.getElementById("closeModal").addEventListener("click", closeMessage);
document.getElementById("modalOk").addEventListener("click", closeMessage);

messageModal.addEventListener("click", function (event) {
    if (event.target === messageModal) {
        closeMessage();
    }
});

// ======================================
// SWITCH LOGIN / REGISTER
// ======================================

document.getElementById("showRegisterButton").addEventListener("click", function () {
    loginPanel.classList.add("hidden");
    registerPanel.classList.remove("hidden");
});

document.getElementById("showLoginButton").addEventListener("click", function () {
    registerPanel.classList.add("hidden");
    loginPanel.classList.remove("hidden");
});

// ======================================
// LOGIN - CONNECTED TO BACKEND
// ======================================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const username = loginName.value.trim();
    const password = loginPassword.value;

    if (!username || !password) {
        showMessage(
            translations[currentLang].loginRequiredTitle,
            translations[currentLang].loginRequiredMessage
        );
        return;
    }

    const submitButton = document.getElementById("loginSubmit");
    submitButton.disabled = true;

    try {

        const result = await apiRequest(
            "/auth/login",
            "POST",
            {
                username: username,
                password: password
            }
        );

        if (result.success !== true) {
            throw new Error(
                result.message || translations[currentLang].loginErrorMessage
            );
        }

        currentUser = {
            userId: result.userId,
            username: result.username,
            role: result.role,
            email: ""
        };

        saveSafeUserData();
        enterApplication();

    } catch (error) {

        showMessage(
            translations[currentLang].loginErrorTitle,
            error.message || translations[currentLang].loginErrorMessage
        );

    } finally {
        submitButton.disabled = false;
    }
});

// ======================================
// REGISTER - CONNECTED TO BACKEND
// ======================================

registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const requestData = {
        username: document.getElementById("registerUsername").value.trim(),
        password: document.getElementById("registerPassword").value,
        email: document.getElementById("registerEmail").value.trim(),
        fullName: document.getElementById("registerFullName").value.trim(),
        studentNumber: document.getElementById("registerStudentNumber").value.trim(),
        department: document.getElementById("registerDepartment").value.trim(),
        academicYear: Number(document.getElementById("registerAcademicYear").value)
    };

    if (
        !requestData.username ||
        !requestData.password ||
        !requestData.email ||
        !requestData.fullName ||
        !requestData.studentNumber ||
        !requestData.department ||
        !requestData.academicYear
    ) {
        showMessage(
            translations[currentLang].registerErrorTitle,
            translations[currentLang].registerRequiredMessage
        );
        return;
    }

    if (requestData.password.length < 8) {
        showMessage(
            translations[currentLang].registerErrorTitle,
            currentLang === "en"
                ? "Password must be at least 8 characters."
                : "كلمة المرور يجب ألا تقل عن 8 أحرف."
        );
        return;
    }

    const submitButton = document.getElementById("registerSubmit");
    submitButton.disabled = true;

    try {

        const result = await apiRequest(
            "/auth/register",
            "POST",
            requestData
        );

        if (result.success !== true) {
            throw new Error(
                result.message || translations[currentLang].registerErrorTitle
            );
        }

        registerForm.reset();

        registerPanel.classList.add("hidden");
        loginPanel.classList.remove("hidden");

        loginName.value = requestData.username;
        loginPassword.value = "";

        showMessage(
            translations[currentLang].registerSuccessTitle,
            result.message || translations[currentLang].registerSuccessMessage
        );

    } catch (error) {

        showMessage(
            translations[currentLang].registerErrorTitle,
            error.message || translations[currentLang].registerErrorTitle
        );

    } finally {
        submitButton.disabled = false;
    }
});

// ======================================
// SAVE SAFE USER DATA
// ======================================

function saveSafeUserData() {

    if (!currentUser) return;

    const safeData = {
        userId: currentUser.userId,
        username: currentUser.username,
        role: currentUser.role
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeData));
}

// ======================================
// ENTER APPLICATION
// ======================================

function enterApplication() {

    loginScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");

    updateUserInterface();
    showPage("home");
    closeSidebar();
}

// ======================================
// USER INFORMATION
// ======================================

function updateUserInterface() {

    if (!currentUser) return;

    const username = currentUser.username || "Student";
    const firstLetter = username.charAt(0).toUpperCase();

    document.getElementById("sidebarName").textContent = username;
    document.getElementById("sidebarEmail").textContent =
        currentUser.email || currentUser.role || "";

    document.getElementById("sidebarAvatar").textContent = firstLetter;

    document.getElementById("profileAvatar").textContent = firstLetter;
    document.getElementById("profileDisplayName").textContent = username;

    document.getElementById("profileName").value = username;
    document.getElementById("profileEmail").value = currentUser.email || "Not provided";
    document.getElementById("profileId").value = currentUser.userId ?? "";
    document.getElementById("profileDepartment").value = currentUser.role || "";

    document.getElementById("suspensionMessage").textContent =
        translations[currentLang].suspended;
}

// ======================================
// PASSWORD SHOW / HIDE
// ======================================

function setupPasswordToggle(buttonId, inputId) {

    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    if (!button || !input) return;

    button.addEventListener("click", function () {

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "◎";
        } else {
            input.type = "password";
            button.textContent = "◉";
        }

    });
}

setupPasswordToggle("togglePassword", "loginPassword");

// ======================================
// SIDEBAR
// ======================================

function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");
}

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
}

menuButton.addEventListener("click", function () {

    if (sidebar.classList.contains("open")) {
        closeSidebar();
    } else {
        openSidebar();
    }

});

sidebarOverlay.addEventListener("click", closeSidebar);

// ======================================
// PAGE NAVIGATION
// ======================================

const pages = {
    home: document.getElementById("homePage"),
    profile: document.getElementById("profilePage"),
    courses: document.getElementById("coursesPage"),
    registration: document.getElementById("registrationPage")
};

function showPage(pageName) {

    Object.values(pages).forEach(page => {
        page.classList.add("hidden");
    });

    if (pages[pageName]) {
        pages[pageName].classList.remove("hidden");
    }

    document.querySelectorAll(".nav-item[data-page]").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );

    });

    if (pageName === "profile") {
        updateUserInterface();
    }

    if (pageName === "courses") {

        document.getElementById("coursesList").classList.remove("hidden");
        document.getElementById("courseDetails").classList.add("hidden");

        renderCourses();
    }

    if (pageName === "registration") {
        document.getElementById("suspensionMessage").textContent =
            translations[currentLang].suspended;
    }

    closeSidebar();
}

document.querySelectorAll(".nav-item[data-page]").forEach(button => {

    button.addEventListener("click", function () {
        showPage(button.dataset.page);
    });

});

document.querySelectorAll("[data-open-page]").forEach(button => {

    button.addEventListener("click", function () {
        showPage(button.dataset.openPage);
    });

});

// ======================================
// COURSES LIST
// ======================================

function renderCourses() {

    const coursesList = document.getElementById("coursesList");
    coursesList.innerHTML = "";

    courses.forEach(course => {

        const courseName = currentLang === "en"
            ? course.name
            : course.arabicName;

        const card = document.createElement("button");

        card.type = "button";
        card.className = "course-card";

        card.innerHTML = `
            <span class="course-card-icon">${course.icon}</span>
            <strong></strong>
            <small>${currentLang === "en"
                ? "Open course materials →"
                : "افتح محتوى المادة ←"}</small>
        `;

        card.querySelector("strong").textContent = courseName;

        card.addEventListener("click", function () {
            openCourse(course.id);
        });

        coursesList.appendChild(card);

    });
}

// ======================================
// OPEN COURSE
// ======================================

function openCourse(courseId) {

    currentCourse = courses.find(course => course.id === courseId);

    if (!currentCourse) return;

    document.getElementById("coursesList").classList.add("hidden");
    document.getElementById("courseDetails").classList.remove("hidden");

    document.getElementById("detailCourseName").textContent =
        currentLang === "en"
            ? currentCourse.name
            : currentCourse.arabicName;

    document.getElementById("detailCourseIcon").textContent =
        currentCourse.icon;

    document.querySelectorAll(".course-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.tab === "lectures");
    });

    renderCourseTab("lectures");
}

document.getElementById("backToCourses").addEventListener("click", function () {

    document.getElementById("courseDetails").classList.add("hidden");
    document.getElementById("coursesList").classList.remove("hidden");

    renderCourses();

});

document.querySelectorAll(".course-tab").forEach(tab => {

    tab.addEventListener("click", function () {

        document.querySelectorAll(".course-tab").forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");
        renderCourseTab(tab.dataset.tab);

    });

});

// ======================================
// COURSE TABS
// ======================================

function renderCourseTab(tabName) {

    const content = document.getElementById("courseTabContent");
    const t = translations[currentLang];

    if (!currentCourse) return;

    if (tabName === "lectures") {

        content.innerHTML = `
            <div class="pdf-card">
                <div class="pdf-icon">PDF</div>
                <div class="pdf-info">
                    <strong>${t.pdfTitle}</strong>
                    <small>${t.pdfDescription}</small>
                </div>
                <a class="pdf-link"
                   href="${currentCourse.pdf}"
                   target="_blank"
                   rel="noopener">
                   ${t.openPdf}
                </a>
            </div>
        `;

        const pdfLink = content.querySelector(".pdf-link");

        pdfLink.addEventListener("click", async function (event) {

            event.preventDefault();

            try {

                const response = await fetch(currentCourse.pdf, {
                    method: "HEAD"
                });

                if (response.ok) {
                    window.open(currentCourse.pdf, "_blank", "noopener");
                } else {
                    showMessage(
                        currentLang === "en" ? "PDF Not Found" : "ملف PDF غير موجود",
                        t.pdfMissing
                    );
                }

            } catch (error) {

                showMessage(
                    currentLang === "en" ? "PDF Not Found" : "ملف PDF غير موجود",
                    t.pdfMissing
                );

            }

        });
    }

    if (tabName === "sheets") {

        content.innerHTML = `
            <div class="empty-state">
                <span>▤</span>
                <strong>${t.noSheets}</strong>
                <p>${t.noSheetsText}</p>
            </div>
        `;

    }

    if (tabName === "absence") {

        content.innerHTML = `
            <div class="empty-state">
                <span>◷</span>
                <strong>${t.noAbsence}</strong>
                <p>${t.noAbsenceText}</p>
            </div>
        `;

    }
}

// ======================================
// LOG OUT
// ======================================

document.getElementById("logoutButton").addEventListener("click", function () {

    currentUser = null;

    localStorage.removeItem(STORAGE_KEY);

    appScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");

    loginPanel.classList.remove("hidden");
    registerPanel.classList.add("hidden");

    loginForm.reset();

    closeSidebar();

    showMessage(
        translations[currentLang].logoutTitle,
        translations[currentLang].logoutMessage
    );

});

// ======================================
// TRANSLATE PAGE
// ======================================

document.getElementById("translateButton").addEventListener("click", function () {

    currentLang = currentLang === "en" ? "ar" : "en";

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle("rtl", currentLang === "ar");

    document.querySelectorAll("[data-en][data-ar]").forEach(element => {

        element.textContent = element.dataset[currentLang];

    });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ar]").forEach(element => {

        element.placeholder = currentLang === "en"
            ? element.dataset.placeholderEn
            : element.dataset.placeholderAr;

    });

    document.getElementById("translateButton").lastElementChild.textContent =
        currentLang === "en"
            ? "Translate This Page"
            : "ترجمة هذه الصفحة";

    document.getElementById("suspensionMessage").textContent =
        translations[currentLang].suspended;

    if (currentUser) {
        updateUserInterface();
    }

    if (!document.getElementById("coursesPage").classList.contains("hidden")) {

        renderCourses();

        if (
            currentCourse &&
            !document.getElementById("courseDetails").classList.contains("hidden")
        ) {

            document.getElementById("detailCourseName").textContent =
                currentLang === "en"
                    ? currentCourse.name
                    : currentCourse.arabicName;

            const activeTab = document.querySelector(".course-tab.active");

            renderCourseTab(activeTab ? activeTab.dataset.tab : "lectures");

        }
    }

});

// ======================================
// DARK / LIGHT MODE
// ======================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkModeEnabled ? "☀" : "☾";

    localStorage.setItem(
        "chiSystemTheme",
        darkModeEnabled ? "dark" : "light"
    );

});

function loadTheme() {

    const savedTheme = localStorage.getItem("chiSystemTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.textContent = "☀";
    }

}

loadTheme();

// ======================================
// INITIAL SETUP
// ======================================

renderCourses();