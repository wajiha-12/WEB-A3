module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/components/Navbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/AppContext.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const dashboardFor = {
    user: "/customer",
    vet: "/vet",
    admin: "/admin"
};
function Navbar() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { user, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    const links = [
        {
            href: "/",
            label: "Home"
        },
        {
            href: "/adopt",
            label: "Adopt"
        },
        {
            href: "/about",
            label: "About"
        },
        ...user ? [
            {
                href: dashboardFor[user.role],
                label: "My dashboard"
            }
        ] : []
    ];
    const linkCls = (href)=>`rounded-md px-3 py-2 text-sm font-medium transition-colors ${(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "bg-white/20 text-sun" : "text-white hover:bg-white/10"}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 bg-brand-900 shadow-md",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "mx-auto flex max-w-6xl items-center justify-between px-4 py-3",
            "aria-label": "Main",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "text-xl font-bold tracking-wide text-white",
                    children: "🐾 FurEver"
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "rounded p-2 text-white md:hidden",
                    "aria-expanded": open,
                    "aria-label": "Toggle menu",
                    onClick: ()=>setOpen((o)=>!o),
                    children: open ? "✕" : "☰"
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-1 bg-brand-900 p-4 md:static md:flex md:w-auto md:flex-row md:items-center md:p-0`,
                    children: [
                        links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: l.href,
                                className: linkCls(l.href),
                                onClick: ()=>setOpen(false),
                                children: l.label
                            }, l.href, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 37,
                                columnNumber: 29
                            }, this)),
                        user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                logout();
                                setOpen(false);
                                router.push("/");
                            },
                            className: "rounded-md bg-sun px-3 py-2 text-left text-sm font-semibold text-brand-900",
                            children: [
                                "Log out (",
                                user.name.split(" ").slice(-1)[0],
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/login",
                                    onClick: ()=>setOpen(false),
                                    className: "rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/10",
                                    children: "Log in"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 44,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/signup",
                                    onClick: ()=>setOpen(false),
                                    className: "rounded-md bg-sun px-3 py-2 text-sm font-semibold text-brand-900",
                                    children: "Sign up"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 45,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 43,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Navbar.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Navbar.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/context/AppContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProvider",
    ()=>AppProvider,
    "useApp",
    ()=>useApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$appointments$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/appointments.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$customers$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/customers.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$pets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/pets.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$vets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/vets.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function AppProvider({ children }) {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [accounts, setAccounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$customers$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialAccounts"]);
    const [pets, setPets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$pets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialPets"]);
    const [vets, setVets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$vets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialVets"]);
    const [customers, setCustomers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$customers$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialCustomers"]);
    const [appointments, setAppointments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$appointments$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialAppointments"]);
    /* ---------- auth ---------- */ const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((email, password)=>{
        const account = accounts.find((a)=>a.email.toLowerCase() === email.trim().toLowerCase());
        if (!account || account.password !== password) return {
            ok: false,
            message: "Email or password is incorrect."
        };
        let session;
        if (account.role === "admin") {
            session = {
                id: "admin",
                name: "Admin",
                email: account.email,
                role: "admin"
            };
        } else if (account.role === "vet") {
            const vet = vets.find((v)=>v.id === account.refId);
            if (!vet || vet.status === "Inactive") return {
                ok: false,
                message: "This vet account has been deactivated."
            };
            session = {
                id: vet.id,
                name: vet.name,
                email: vet.email,
                role: "vet"
            };
        } else {
            const customer = customers.find((c)=>c.id === account.refId);
            if (!customer) return {
                ok: false,
                message: "Account not found."
            };
            if (customer.banned) return {
                ok: false,
                message: "This account has been banned. Contact support."
            };
            session = {
                id: customer.id,
                name: customer.name,
                email: customer.email,
                role: "user"
            };
        }
        setUser(session);
        return {
            ok: true,
            message: `Welcome ${session.name}!`,
            user: session
        };
    }, [
        accounts,
        vets,
        customers
    ]);
    const signup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(({ name, email, password, dateOfBirth })=>{
        if (accounts.some((a)=>a.email.toLowerCase() === email.toLowerCase())) {
            return {
                ok: false,
                message: "An account with this email already exists."
            };
        }
        const id = `u${Date.now()}`;
        setCustomers((prev)=>[
                ...prev,
                {
                    id,
                    name,
                    email,
                    dateOfBirth,
                    phoneNumber: "",
                    address: "",
                    banned: false
                }
            ]);
        setAccounts((prev)=>[
                ...prev,
                {
                    email,
                    password,
                    role: "user",
                    refId: id
                }
            ]);
        return {
            ok: true,
            message: "Signup successful! Please log in."
        };
    }, [
        accounts
    ]);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setUser(null), []);
    /* ---------- pets ---------- */ const addPet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((input)=>{
        const pet = {
            ...input,
            id: `new-${Date.now()}`,
            image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultPetImage"])(input.species)
        };
        setPets((prev)=>[
                pet,
                ...prev
            ]);
        return pet;
    }, []);
    const updatePet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, input)=>{
        setPets((prev)=>prev.map((p)=>p.id === id ? {
                    ...p,
                    ...input,
                    image: p.image.includes("default-") ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultPetImage"])(input.species) : p.image
                } : p));
    }, []);
    const removePet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>setPets((prev)=>prev.filter((p)=>p.id !== id)), []);
    const adoptPet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((petId, phone, address)=>{
        if (!user || user.role !== "user") return {
            ok: false,
            message: "Please log in as a customer to adopt a pet."
        };
        const pet = pets.find((p)=>p.id === petId);
        if (!pet || pet.status !== "Available") return {
            ok: false,
            message: "This pet is no longer available."
        };
        setPets((prev)=>prev.map((p)=>p.id === petId ? {
                    ...p,
                    status: "Adopted",
                    adoptedBy: user.id,
                    adoptionDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todayISO"])()
                } : p));
        setCustomers((prev)=>prev.map((c)=>c.id === user.id ? {
                    ...c,
                    phoneNumber: phone,
                    address
                } : c));
        return {
            ok: true,
            message: `${pet.name} is now yours. Congratulations!`
        };
    }, [
        user,
        pets
    ]);
    /* ---------- vets ---------- */ const addVet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((input)=>{
        if (accounts.some((a)=>a.email.toLowerCase() === input.email.toLowerCase())) {
            return {
                ok: false,
                message: "A user with this email already exists."
            };
        }
        const id = `v${Date.now()}`;
        const { password, ...rest } = input;
        setVets((prev)=>[
                ...prev,
                {
                    ...rest,
                    id,
                    status: "Active"
                }
            ]);
        setAccounts((prev)=>[
                ...prev,
                {
                    email: input.email,
                    password,
                    role: "vet",
                    refId: id
                }
            ]);
        return {
            ok: true,
            message: `${input.name} was added.`
        };
    }, [
        accounts
    ]);
    const deactivateVet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        if (appointments.some((a)=>a.vetId === id && __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["activeStatuses"].includes(a.status))) {
            return {
                ok: false,
                message: "This vet has pending or approved appointments."
            };
        }
        setVets((prev)=>prev.map((v)=>v.id === id ? {
                    ...v,
                    status: "Inactive"
                } : v));
        return {
            ok: true,
            message: "Vet successfully deactivated."
        };
    }, [
        appointments
    ]);
    const updateVet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, changes)=>{
        setVets((prev)=>prev.map((v)=>v.id === id ? {
                    ...v,
                    ...changes
                } : v));
        if (changes.name) setUser((u)=>u && u.id === id ? {
                ...u,
                name: changes.name
            } : u);
    }, []);
    const getAvailableVets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((date, start, end)=>vets.filter((v)=>v.status === "Active" && !appointments.some((a)=>a.vetId === v.id && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isBlockingAppointment"])(a, date, start, end))), [
        vets,
        appointments
    ]);
    /* ---------- customers ---------- */ const toggleBan = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setCustomers((prev)=>prev.map((c)=>c.id === id ? {
                    ...c,
                    banned: !c.banned
                } : c));
    }, []);
    const updateCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, changes)=>{
        setCustomers((prev)=>prev.map((c)=>c.id === id ? {
                    ...c,
                    ...changes
                } : c));
        if (changes.name) setUser((u)=>u && u.id === id ? {
                ...u,
                name: changes.name
            } : u);
    }, []);
    /* ---------- appointments ---------- */ const bookAppointment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((data)=>{
        const appt = {
            ...data,
            id: `a${Date.now()}`,
            status: "Pending",
            notes: ""
        };
        setAppointments((prev)=>[
                appt,
                ...prev
            ]);
        return appt;
    }, []);
    const setStatus = (id, status, extra = {})=>setAppointments((prev)=>prev.map((a)=>a.id === id ? {
                    ...a,
                    status,
                    ...extra
                } : a));
    const cancelAppointment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>setStatus(id, "Canceled"), []);
    const decideAppointment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, status)=>setStatus(id, status), []);
    const completeAppointment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, notes)=>setStatus(id, "Done", {
            notes
        }), []);
    const rescheduleAppointment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, date, start, end)=>{
        const current = appointments.find((a)=>a.id === id);
        if (!current) return {
            ok: false,
            message: "Appointment not found."
        };
        const clash = appointments.some((a)=>a.id !== id && a.vetId === current.vetId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isBlockingAppointment"])(a, date, start, end));
        if (clash) return {
            ok: false,
            message: "The vet is already booked at that time. Choose another slot."
        };
        setAppointments((prev)=>prev.map((a)=>a.id === id ? {
                    ...a,
                    date,
                    startTime: start,
                    endTime: end
                } : a));
        return {
            ok: true,
            message: "Appointment rescheduled."
        };
    }, [
        appointments
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            user,
            login,
            signup,
            logout,
            pets,
            addPet,
            updatePet,
            removePet,
            adoptPet,
            vets,
            addVet,
            deactivateVet,
            updateVet,
            getAvailableVets,
            customers,
            toggleBan,
            updateCustomer,
            appointments,
            bookAppointment,
            cancelAppointment,
            rescheduleAppointment,
            decideAppointment,
            completeAppointment
        }), [
        user,
        login,
        signup,
        logout,
        pets,
        addPet,
        updatePet,
        removePet,
        adoptPet,
        vets,
        addVet,
        deactivateVet,
        updateVet,
        getAvailableVets,
        customers,
        toggleBan,
        updateCustomer,
        appointments,
        bookAppointment,
        cancelAppointment,
        rescheduleAppointment,
        decideAppointment,
        completeAppointment
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/context/AppContext.tsx",
        lineNumber: 229,
        columnNumber: 10
    }, this);
}
function useApp() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
    return ctx;
}
}),
"[project]/data/appointments.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialAppointments",
    ()=>initialAppointments
]);
const initialAppointments = [
    {
        id: "a1",
        userId: "u1",
        userName: "Sara",
        vetId: "v1",
        petId: "5",
        petName: "Oliver",
        date: "2026-12-03",
        startTime: "10:00",
        endTime: "10:30",
        reason: "Annual vaccination",
        medicalHistory: "",
        notes: "",
        status: "Pending"
    },
    {
        id: "a2",
        userId: "u1",
        userName: "Sara",
        vetId: "v2",
        petId: "10",
        petName: "Daisy",
        date: "2026-12-05",
        startTime: "14:00",
        endTime: "14:30",
        reason: "Limping on the front left paw",
        medicalHistory: "Minor sprain last year",
        notes: "",
        status: "Approved"
    },
    {
        id: "a3",
        userId: "u1",
        userName: "Sara",
        vetId: "v1",
        petId: "5",
        petName: "Oliver",
        date: "2026-11-10",
        startTime: "09:00",
        endTime: "09:30",
        reason: "Welcome check-up",
        medicalHistory: "",
        notes: "Healthy. Vaccines up to date. Weight 4.2 kg.",
        status: "Done"
    },
    {
        id: "a4",
        userId: "u2",
        userName: "Ali",
        vetId: "v1",
        petId: "15",
        petName: "Shadow",
        date: "2026-12-04",
        startTime: "11:00",
        endTime: "11:30",
        reason: "Dental check",
        medicalHistory: "",
        notes: "",
        status: "Pending"
    },
    {
        id: "a5",
        userId: "u3",
        userName: "Hanaa",
        vetId: "v3",
        petId: "15",
        petName: "Shadow",
        date: "2026-12-08",
        startTime: "15:00",
        endTime: "15:30",
        reason: "Follow-up on skin rash",
        medicalHistory: "Allergic to some shampoos",
        notes: "",
        status: "Approved"
    },
    {
        id: "a6",
        userId: "u1",
        userName: "Sara",
        vetId: "v1",
        petId: "10",
        petName: "Daisy",
        date: "2026-11-02",
        startTime: "16:00",
        endTime: "16:30",
        reason: "Deworming",
        medicalHistory: "",
        notes: "Deworming done. Next dose in three months.",
        status: "Done"
    }
];
}),
"[project]/data/customers.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialAccounts",
    ()=>initialAccounts,
    "initialCustomers",
    ()=>initialCustomers
]);
const initialCustomers = [
    {
        id: "u1",
        name: "Sara Ahmed",
        email: "sara@example.com",
        dateOfBirth: "1998-04-12",
        phoneNumber: "0311 1234567",
        address: "House 12, Street 4, Satellite Town, Rawalpindi",
        banned: false
    },
    {
        id: "u2",
        name: "Hamza Ali",
        email: "hamza@example.com",
        dateOfBirth: "1995-08-30",
        phoneNumber: "0312 2345678",
        address: "Flat 5, F-8 Markaz, Islamabad",
        banned: false
    },
    {
        id: "u3",
        name: "Mariam Noor",
        email: "mariam@example.com",
        dateOfBirth: "2000-01-21",
        phoneNumber: "0313 3456789",
        address: "Gulberg III, Lahore",
        banned: false
    },
    {
        id: "u4",
        name: "Omar Farooq",
        email: "omar@example.com",
        dateOfBirth: "1990-11-05",
        phoneNumber: "0314 4567890",
        address: "Bahria Town Phase 4, Rawalpindi",
        banned: true
    },
    {
        id: "u5",
        name: "Fatima Zahra",
        email: "fatima@example.com",
        dateOfBirth: "1999-06-17",
        phoneNumber: "0315 5678901",
        address: "DHA Phase 2, Islamabad",
        banned: false
    },
    {
        id: "u6",
        name: "Ali Raza",
        email: "ali@example.com",
        dateOfBirth: "1993-02-09",
        phoneNumber: "0316 6789012",
        address: "Johar Town, Lahore",
        banned: false
    }
];
const initialAccounts = [
    {
        email: "admin@furever.com",
        password: "admin123",
        role: "admin",
        refId: "admin"
    },
    {
        email: "ayesha@furever.com",
        password: "vet12345",
        role: "vet",
        refId: "v1"
    },
    {
        email: "bilal@furever.com",
        password: "vet12345",
        role: "vet",
        refId: "v2"
    },
    {
        email: "sara@example.com",
        password: "user1234",
        role: "user",
        refId: "u1"
    },
    {
        email: "hamza@example.com",
        password: "user1234",
        role: "user",
        refId: "u2"
    },
    {
        email: "omar@example.com",
        password: "user1234",
        role: "user",
        refId: "u4"
    }
];
}),
"[project]/data/pets.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialPets",
    ()=>initialPets
]);
const initialPets = [
    {
        id: "1",
        name: "Bruno",
        species: "Dog",
        breed: "Labrador Retriever",
        age: 3,
        status: "Available",
        image: "/pets/pet-1.jpg",
        description: "Bruno is a goofy, food-motivated Lab who greets everyone like an old friend. He knows sit, paw and stay."
    },
    {
        id: "2",
        name: "Luna",
        species: "Cat",
        breed: "Persian",
        age: 2,
        status: "Available",
        image: "/pets/pet-2.jpg",
        description: "Luna is a calm lap cat who loves window sunbathing and a gentle brush every evening."
    },
    {
        id: "3",
        name: "Max",
        species: "Dog",
        breed: "German Shepherd",
        age: 4,
        status: "Available",
        image: "/pets/pet-3.jpg",
        description: "Max is loyal and cleverand does best with an owner who enjoys long walks and training games."
    },
    {
        id: "4",
        name: "Bella",
        species: "Dog",
        breed: "Golden Retriever",
        age: 1,
        status: "Available",
        image: "/pets/pet-4.jpg",
        description: "Bella is a playful puppy-at-heart who loves fetch, water and meeting new people."
    },
    {
        id: "5",
        name: "Oliver",
        species: "Cat",
        breed: "Siamese",
        age: 5,
        status: "Adopted",
        image: "/pets/pet-5.png",
        description: "Oliver is a chatty Siamese who found his forever home last month.",
        adoptedBy: "u1",
        adoptionDate: "2026-10-12"
    },
    {
        id: "6",
        name: "Coco",
        species: "Rabbit",
        breed: "Holland Lop",
        age: 1,
        status: "Available",
        image: "/pets/pet-6.jpg",
        description: "Coco is a floppy-eared bunny who loves fresh greens and being talked to softly."
    },
    {
        id: "7",
        name: "Rocky",
        species: "Dog",
        breed: "Beagle",
        age: 2,
        status: "Available",
        image: "/pets/pet-7.jpg",
        description: "Rocky follows his nose everywhere. A secure garden and plenty of sniff walks make him happy."
    },
    {
        id: "8",
        name: "Misty",
        species: "Cat",
        breed: "Maine Coon",
        age: 3,
        status: "Available",
        image: "/pets/pet-8.jpg",
        description: "Misty is a gentle giant with a fluffy tail and a soft chirp instead of a meow."
    },
    {
        id: "9",
        name: "Kiwi",
        species: "Bird",
        breed: "Budgerigar",
        age: 1,
        status: "Available",
        image: "/pets/pet-9.jpg",
        description: "Kiwi whistles every morning and is learning to say his first words."
    },
    {
        id: "10",
        name: "Daisy",
        species: "Dog",
        breed: "Pomeranian",
        age: 2,
        status: "Adopted",
        image: "/pets/pet-10.jpg",
        description: "Daisy has joined a family with a big backyard and lots of cuddles.",
        adoptedBy: "u1",
        adoptionDate: "2026-09-20"
    },
    {
        id: "11",
        name: "Simba",
        species: "Cat",
        breed: "Ginger Tabby",
        age: 1,
        status: "Available",
        image: "/pets/pet-11.jpg",
        description: "Simba is a bold kitten who climbs everything and purrs at the slightest attention."
    },
    {
        id: "12",
        name: "Snowy",
        species: "Rabbit",
        breed: "Angora",
        age: 2,
        status: "Pending",
        image: "/pets/pet-12.jpg",
        description: "Snowy has a cloud-soft coat and needs gentle grooming a few times a week."
    },
    {
        id: "13",
        name: "Charlie",
        species: "Dog",
        breed: "Bulldog",
        age: 6,
        status: "Available",
        image: "/pets/pet-13.jpg",
        description: "Charlie is a relaxed senior who enjoys short strolls and long naps on the sofa."
    },
    {
        id: "14",
        name: "Mango",
        species: "Bird",
        breed: "Cockatiel",
        age: 2,
        status: "Available",
        image: "/pets/pet-14.jpg",
        description: "Mango loves to perch on a shoulder and hum along to music."
    },
    {
        id: "15",
        name: "Shadow",
        species: "Cat",
        breed: "Bombay",
        age: 4,
        status: "Adopted",
        image: "/pets/pet-15.jpg",
        description: "Shadow settled into his new home within a day and now rules the sofa.",
        adoptedBy: "u2",
        adoptionDate: "2026-11-01"
    },
    {
        id: "16",
        name: "Zoe",
        species: "Dog",
        breed: "Siberian Husky",
        age: 2,
        status: "Available",
        image: "/pets/pet-16.jpg",
        description: "Zoe has endless energy and a talkative personality. She needs an active home with a secure yard."
    }
];
}),
"[project]/data/vets.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialVets",
    ()=>initialVets,
    "specialities",
    ()=>specialities
]);
const initialVets = [
    {
        id: "v1",
        name: "Dr. Ayesha Khan",
        email: "ayesha@furever.com",
        speciality: "General Practice",
        experienceYears: 9,
        bio: "Handles check-ups, vaccinations and everyday health questions for dogs and cats.",
        phoneNumber: "0300 1112233",
        status: "Active"
    },
    {
        id: "v2",
        name: "Dr. Bilal Ahmed",
        email: "bilal@furever.com",
        speciality: "Surgery",
        experienceYears: 12,
        bio: "Performs routine and emergency surgeries and guides pets through recovery.",
        phoneNumber: "0301 2223344",
        status: "Active"
    },
    {
        id: "v3",
        name: "Dr. Sana Malik",
        email: "sana@furever.com",
        speciality: "Exotic Pets",
        experienceYears: 7,
        bio: "Cares for rabbits, birds and other small companions.",
        phoneNumber: "0302 3334455",
        status: "Active"
    },
    {
        id: "v4",
        name: "Dr. Usman Raza",
        email: "usman@furever.com",
        speciality: "Dermatology",
        experienceYears: 6,
        bio: "Treats skin allergies, coat problems and parasite issues.",
        phoneNumber: "0303 4445566",
        status: "Active"
    },
    {
        id: "v5",
        name: "Dr. Hina Farooq",
        email: "hina@furever.com",
        speciality: "Nutrition",
        experienceYears: 8,
        bio: "Builds diet and exercise plans for puppies, kittens and senior pets.",
        phoneNumber: "0304 5556677",
        status: "Active"
    },
    {
        id: "v6",
        name: "Dr. Kamran Shah",
        email: "kamran@furever.com",
        speciality: "General Practice",
        experienceYears: 15,
        bio: "Veteran vet who is currently on leave.",
        phoneNumber: "0305 6667788",
        status: "Inactive"
    }
];
const specialities = [
    "General Practice",
    "Surgery",
    "Exotic Pets",
    "Dermatology",
    "Nutrition",
    "Dentistry"
];
}),
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "activeStatuses",
    ()=>activeStatuses,
    "defaultPetImage",
    ()=>defaultPetImage,
    "formatDate",
    ()=>formatDate,
    "formatTime",
    ()=>formatTime,
    "getPetById",
    ()=>getPetById,
    "isBlockingAppointment",
    ()=>isBlockingAppointment,
    "isValidEmail",
    ()=>isValidEmail,
    "isValidPhone",
    ()=>isValidPhone,
    "overlaps",
    ()=>overlaps,
    "todayISO",
    ()=>todayISO
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$pets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/pets.ts [app-ssr] (ecmascript)");
;
function getPetById(id) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$pets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialPets"].find((p)=>p.id === id);
}
function formatDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}
function formatTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const suffix = h >= 12 ? "PM" : "AM";
    return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${suffix}`;
}
function todayISO() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function isValidPhone(value) {
    return /^[0-9+\-\s]{10,15}$/.test(value);
}
function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
}
const activeStatuses = [
    "Pending",
    "Approved"
];
function isBlockingAppointment(a, date, start, end) {
    return activeStatuses.includes(a.status) && a.date === date && overlaps(a.startTime, a.endTime, start, end);
}
function defaultPetImage(species) {
    return `/pets/default-${species.toLowerCase()}.svg`;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1vbyx2dvyka65._.js.map