/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/about.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/about.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*,\r\n*::before,\r\n*::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n:root {\r\n  --bg-page: #f7f4ef;\r\n  --text-primary: #24211e;\r\n  --text-secondary: #5c554e;\r\n  --accent: #b85635;\r\n  --accent-hover: #9f4628;\r\n  --border-soft: #e2d8cb;\r\n  --frame-bg: #efe7dc;\r\n}\r\n\r\nbody {\r\n  margin: 0;\r\n  background-color: var(--bg-page);\r\n  color: var(--text-primary);\r\n  font-family: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\r\n  line-height: 1.65;\r\n}\r\n\r\n.about-page {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100vh;\r\n}\r\n\r\n.about {\r\n  flex: 1;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);\r\n  align-items: center;\r\n  gap: clamp(32px, 5vw, 72px);\r\n  max-width: 1160px;\r\n  width: 100%;\r\n  margin: 0 auto;\r\n  padding: clamp(36px, 6vw, 80px) clamp(20px, 4vw, 48px);\r\n}\r\n\r\n.about-info {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  gap: 18px;\r\n}\r\n\r\n.about-info::before {\r\n  content: \"OUR STORY & PHILOSOPHY\";\r\n  font-size: 0.75rem;\r\n  font-weight: 700;\r\n  letter-spacing: 0.14em;\r\n  text-transform: uppercase;\r\n  color: var(--accent);\r\n}\r\n\r\n.about-name {\r\n  margin: 0;\r\n  font-family: Georgia, \"Times New Roman\", serif;\r\n  font-size: clamp(2.4rem, 4.5vw, 3.6rem);\r\n  font-weight: 500;\r\n  line-height: 1.1;\r\n  letter-spacing: -0.02em;\r\n  color: var(--text-primary);\r\n}\r\n\r\n.about-name::after {\r\n  content: \"\";\r\n  display: block;\r\n  width: 56px;\r\n  height: 1px;\r\n  margin-top: 18px;\r\n  background-color: var(--border-soft);\r\n}\r\n\r\n.about-des {\r\n  margin: 0;\r\n  max-width: 52ch;\r\n  font-size: 1.02rem;\r\n  color: var(--text-secondary);\r\n}\r\n\r\n.about-img {\r\n  position: relative;\r\n  width: 100%;\r\n  aspect-ratio: 4 / 3;\r\n  object-fit: cover;\r\n  object-position: center;\r\n  border-radius: 22px;\r\n  border: 2px solid var(--border-soft);\r\n  background-color: var(--frame-bg);\r\n  box-shadow:\r\n    14px 14px 0 -2px var(--bg-page),\r\n    14px 14px 0 0 var(--frame-bg),\r\n    0 18px 36px rgba(36, 33, 30, 0.08);\r\n}\r\n\r\n.about-footer {\r\n  max-width: 1160px;\r\n  width: 100%;\r\n  margin: 0 auto;\r\n  padding: 24px clamp(20px, 4vw, 48px) 36px;\r\n  border-top: 1px solid var(--border-soft);\r\n  text-align: center;\r\n}\r\n\r\n.about-footer-text {\r\n  margin: 0;\r\n  font-size: 0.8rem;\r\n  font-weight: 600;\r\n  letter-spacing: 0.12em;\r\n  color: var(--text-secondary);\r\n}\r\n\r\n@media (max-width: 820px) {\r\n  .about {\r\n    grid-template-columns: 1fr;\r\n    gap: 36px;\r\n  }\r\n\r\n  .about-img {\r\n    order: -1;\r\n    box-shadow: 0 14px 28px rgba(36, 33, 30, 0.08);\r\n  }\r\n}\r\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/about.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/iStyle.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/iStyle.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n  --header-h: 250px; /* full image height */\r\n  --bar-h: 64px;     /* strip of the header that stays visible while scrolling */\r\n}\r\n\r\nheader {\r\n  display: grid;\r\n  grid-template-columns: 1fr;\r\n  grid-template-rows: 1fr;\r\n\r\n  max-height: var(--header-h);\r\n  margin-bottom: 5px;\r\n\r\n  /* stick the header, but slide it up so only the bottom strip\r\n     (the nav buttons) stays pinned to the top of the screen */\r\n  position: sticky;\r\n  top: calc(var(--bar-h) - var(--header-h));\r\n  z-index: 100;\r\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);\r\n}\r\n\r\nheader > img {\r\n  grid-area: 1 / 1;\r\n  width: 100%;\r\n  height: var(--header-h);\r\n\r\n  object-fit: cover;\r\n  object-position: center top;\r\n\r\n  z-index: 0;\r\n}\r\n\r\nheader > nav {\r\n  grid-area: 1 / 1;\r\n  z-index: 1;\r\n\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  align-self: end;\r\n  height: var(--bar-h);\r\n  gap: 22px;\r\n}\r\n\r\nnav button {\r\n  border: 2px solid transparent;\r\n  border-radius: 8px;\r\n  padding: 5px 32px;\r\n  font-family: monospace;\r\n  font-size: 30px;\r\n  cursor: pointer;\r\n\r\n  background: #f3ebdd;\r\n  color: #14342b;\r\n  transition: background-color 0.15s, transform 0.15s;\r\n}\r\n\r\nnav button:hover {\r\n  background: #f7d27a;\r\n  transform: translateY(-2px);\r\n}\r\n\r\nnav button.active {\r\n  background: #f2b134;\r\n  border-color: #14342b;\r\n  font-weight: bold;\r\n}\r\n\r\nnav button:focus-visible {\r\n  outline: 3px solid #14342b;\r\n  outline-offset: 2px;\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  nav button {\r\n    transition: none;\r\n  }\r\n  nav button:hover {\r\n    transform: none;\r\n  }\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/iStyle.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/menuStyle.css"
/*!*****************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/menuStyle.css ***!
  \*****************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Instrument+Sans:wght@400;500&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*,\r\n*::before,\r\n*::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n#content .menu {\r\n  background: white;\r\n}\r\n\r\n.menu {\r\n  --green: #14342b;\r\n  --ivory: #f3ebdd;\r\n  --muted: #b4c4ba;\r\n  --marigold: #f2b134;\r\n  --rule: rgba(243, 235, 221, 0.28);\r\n\r\n  max-width: 900px;\r\n  margin: 0 auto 40px;\r\n  padding: 24px clamp(16px, 4vw, 48px) 48px;\r\n  background: var(--green);\r\n  color: var(--ivory);\r\n  font-family: \"Instrument Sans\", system-ui, sans-serif;\r\n  line-height: 1.55;\r\n}\r\n\r\n/*  section title */\r\n.menu-section + .menu-section {\r\n  margin-top: 56px;\r\n}\r\n\r\n.section-title {\r\n  margin: 24px 0 8px;\r\n  text-align: center;\r\n  font-family: \"Fraunces\", Georgia, serif;\r\n  font-weight: 700;\r\n  font-size: clamp(2rem, 5vw, 2.8rem);\r\n  letter-spacing: 0.01em;\r\n  color: var(--marigold);\r\n}\r\n\r\n.section-title::after {\r\n  content: \"\";\r\n  display: block;\r\n  height: 2px;\r\n  width: 100%;\r\n  margin: 12px auto 0;\r\n  background: var(--green);\r\n}\r\n\r\n/*  dish cards  */\r\n.cards {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.menu-card {\r\n  display: grid;\r\n  grid-template-columns: 1fr 190px;\r\n  align-items: center;\r\n  gap: clamp(20px, 4vw, 44px);\r\n  padding: 28px 0;\r\n  border-bottom: 1px solid var(--rule);\r\n}\r\n\r\n.menu-card:last-child {\r\n  border-bottom: none;\r\n}\r\n\r\n/* every second dish flips: image left, text right */\r\n.menu-card:nth-child(even) {\r\n  grid-template-columns: 190px 1fr;\r\n}\r\n\r\n.menu-card:nth-child(even) .dish-img {\r\n  order: -1;\r\n}\r\n\r\n/*  text */\r\n.dish-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 10px;\r\n}\r\n\r\n.dish-name {\r\n  margin: 0;\r\n  font-family: \"Fraunces\", Georgia, serif;\r\n  font-weight: 500;\r\n  font-size: 1.45rem;\r\n  line-height: 1.2;\r\n  color: black;\r\n}\r\n\r\n/* dotted line between name and price, like a printed menu */\r\n.dish-leader {\r\n  flex: 1;\r\n  min-width: 16px;\r\n  border-bottom: 2px dotted var(--rule);\r\n  transform: translateY(-4px);\r\n}\r\n\r\n.dish-price {\r\n  margin: 0;\r\n  font-weight: 500;\r\n  font-size: 1.15rem;\r\n  color: var(--marigold);\r\n  white-space: nowrap;\r\n}\r\n\r\n.dish-des {\r\n  margin: 10px 0 0;\r\n  max-width: 52ch;\r\n  color: var(--muted);\r\n  font-size: 0.98rem;\r\n}\r\n\r\n/* image: arch window  */\r\n.menu-card > img {\r\n  display: block;\r\n  width: 100%;\r\n  height: auto;\r\n  aspect-ratio: 4 / 5;\r\n  object-fit: cover;\r\n  border-radius: 8px 8px 8px 8px;\r\n  /* border: 3px solid var(--marigold); */\r\n  padding: 1px;\r\n  background: var(--green);\r\n  align-self: center;\r\n}\r\n\r\n/*  small screens  */\r\n@media (max-width: 560px) {\r\n  .menu-card,\r\n  .menu-card:nth-child(even) {\r\n    grid-template-columns: 1fr;\r\n    gap: 16px;\r\n  }\r\n\r\n  .menu-card > img,\r\n  .menu-card:nth-child(even) .dish-img {\r\n    order: -1;\r\n    width: 150px;\r\n    justify-self: center;\r\n  }\r\n}\r\n\r\n/*  large screens: two dishes side by side  */\r\n@media (min-width: 1000px) {\r\n  .menu {\r\n    max-width: 1280px;\r\n    padding-inline: clamp(32px, 5vw, 72px);\r\n  }\r\n\r\n  .cards {\r\n    display: grid;\r\n    grid-template-columns: 1fr 1fr;\r\n    column-gap: clamp(40px, 5vw, 80px);\r\n  }\r\n\r\n  /* no zig-zag in two columns: text left, image right everywhere */\r\n  .menu-card,\r\n  .menu-card:nth-child(even) {\r\n    grid-template-columns: 1fr 150px;\r\n    gap: 24px;\r\n  }\r\n\r\n  .menu-card:nth-child(even) .dish-img {\r\n    order: 0;\r\n  }\r\n\r\n  /* keep the divider only between rows, not under the last row */\r\n  .menu-card:last-child,\r\n  .menu-card:nth-last-child(2):nth-child(odd) {\r\n    border-bottom: none;\r\n  }\r\n}\r\n\r\n/* very wide monitors */\r\n@media (min-width: 1700px) {\r\n  .menu {\r\n    max-width: 1500px;\r\n  }\r\n\r\n  .menu-card,\r\n  .menu-card:nth-child(even) {\r\n    grid-template-columns: 1fr 180px;\r\n  }\r\n\r\n  .dish-name {\r\n    font-size: 1.6rem;\r\n  }\r\n\r\n  .dish-des {\r\n    font-size: 1.05rem;\r\n  }\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/menuStyle.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Instrument+Sans:wght@400;500&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/* ---------- tokens (same palette as the menu page) ---------- */\r\n:root {\r\n  --green: #14342b;\r\n  --ivory: #f3ebdd;\r\n  --muted: #b4c4ba;\r\n  --marigold: #f2b134;\r\n  --rule: rgba(243, 235, 221, 0.28);\r\n\r\n  --font-display: \"Fraunces\", Georgia, serif;\r\n  --font-body: \"Instrument Sans\", system-ui, sans-serif;\r\n\r\n  --hero-height: clamp(280px, 38vw, 440px);\r\n  --banner-height: clamp(180px, 24vw, 320px);\r\n  --content-width: min(100%, 1100px);\r\n}\r\n\r\n/* ---------- base ---------- */\r\n*,\r\n*::before,\r\n*::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  margin: 0;\r\n}\r\n\r\n#content {\r\n  width: 100%;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n\r\n#content .home-div {\r\n  display: grid;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   1. Hero  (first .home-div in #content)\r\n   Image and text share one grid cell so the text sits on top.\r\n   ========================================================= */\r\n#content > .home-div:first-child > img {\r\n  grid-area: 1 / 1;\r\n  width: 100%;\r\n  height: var(--hero-height);\r\n  object-fit: cover;\r\n  filter: brightness(55%);\r\n}\r\n\r\n#content > .home-div:first-child > .home-subDiv {\r\n  grid-area: 1 / 1;\r\n  z-index: 1; \r\n\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  align-items: center;\r\n  padding: 0 20px;\r\n  text-align: center;\r\n  color: var(--ivory);\r\n}\r\n\r\n#content > .home-div:first-child > .home-subDiv h1 {\r\n  margin: 0 0 12px;\r\n  font-family: var(--font-display);\r\n  font-weight: 700;\r\n  font-size: clamp(2.8rem, 8vw, 5rem);\r\n  letter-spacing: 0.04em;\r\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);\r\n}\r\n\r\n#content > .home-div:first-child > .home-subDiv h2 {\r\n  margin: 0;\r\n  font-family: var(--font-body);\r\n  font-weight: 400;\r\n  font-size: clamp(1rem, 2.2vw, 1.4rem);\r\n  letter-spacing: 0.2em;\r\n  color: var(--marigold);\r\n  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   2. Welcome card + daily special (inside .miniWrapper)\r\n   ========================================================= */\r\n.miniWrapper {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: clamp(40px, 6vw, 72px);\r\n  padding: clamp(32px, 6vw, 72px) clamp(16px, 4vw, 48px);\r\n  background: white;\r\n  color: black;\r\n  font-family: var(--font-body);\r\n  line-height: 1.6;\r\n}\r\n\r\n/* square, framed photos (welcome card + daily special) */\r\n.miniWrapper img {\r\n  display: block;\r\n  width: 100%;\r\n  aspect-ratio: 1 / 1;\r\n  height: auto;\r\n  object-fit: cover;\r\n  border-radius: 0;\r\n  padding: 4px;\r\n  background: var(--green);\r\n}\r\n\r\n/* ---------- welcome card: image | text ---------- */\r\n.miniWrapper > .home-div {\r\n  grid-template-columns: minmax(220px, 380px) 1fr;\r\n  align-items: center;\r\n  gap: clamp(24px, 5vw, 56px);\r\n  width: var(--content-width);\r\n  margin: 0;\r\n}\r\n\r\n.miniWrapper > .home-div > img {\r\n  grid-area: 1 / 1;\r\n}\r\n\r\n.miniWrapper > .home-div > .home-subDiv {\r\n  grid-area: 1 / 2;\r\n\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  align-items: flex-start;\r\n  color: var(--ivory);\r\n}\r\n\r\n.miniWrapper > .home-div > .home-subDiv > h1 {\r\n  margin: 0 0 16px;\r\n  font-family: var(--font-display);\r\n  font-weight: 700;\r\n  font-size: clamp(2rem, 4vw, 2.8rem);\r\n  letter-spacing: 0;\r\n  line-height: 1.15;\r\n  color: black;\r\n}\r\n\r\n/* home.js writes the title in lower case; capitalise its first letter */\r\n.miniWrapper > .home-div > .home-subDiv > h1::first-letter {\r\n  text-transform: uppercase;\r\n}\r\n\r\n.miniWrapper > .home-div > .home-subDiv h2 {\r\n  margin: 0;\r\n  max-width: 52ch;\r\n  font-size: 1.05rem;\r\n  font-weight: 400;\r\n  color: black;\r\n}\r\n\r\n/* ---------- daily special: image | title over two dishes ---------- */\r\n.home1-div {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  grid-template-rows: auto 1fr;\r\n  column-gap: clamp(20px, 3vw, 40px);\r\n  row-gap: 16px;\r\n  width: var(--content-width);\r\n}\r\n\r\n.home1-div > img {\r\n  grid-area: 1 / 1 / 3 / 2; /* first column, spans both rows */\r\n  align-self: start;\r\n}\r\n\r\n.home1-div > h1 {\r\n  grid-column: 2 / 4;\r\n  margin: 0;\r\n  font-family: var(--font-display);\r\n  font-weight: 700;\r\n  font-size: clamp(1.8rem, 3.5vw, 2.4rem);\r\n  color: var(--green);\r\n}\r\n\r\n.home1-div > h1::after {\r\n  content: \"\";\r\n  display: block;\r\n  width: 100%;\r\n  height: 2px;\r\n  margin-top: 12px;\r\n  background: var(--rule);\r\n}\r\n\r\n.home1-div .miniDiv,\r\n.home1-div .miniDiv2 {\r\n  display: flex;\r\n  flex-direction: column;\r\n  grid-row: 2;\r\n}\r\n\r\n.home1-div .miniDiv {\r\n  grid-column: 2;\r\n}\r\n\r\n.home1-div .miniDiv2 {\r\n  grid-column: 3;\r\n}\r\n\r\n.home1-div h2 {\r\n  margin: 0 0 8px;\r\n  font-family: var(--font-display);\r\n  font-weight: 500;\r\n  font-size: 1.45rem;\r\n  line-height: 1.2;\r\n}\r\n\r\n.home1-div .miniDiv p,\r\n.home1-div .miniDiv2 p {\r\n  margin: 0;\r\n  color:  rgb(0, 0, 0);\r\n  font-size: 0.98rem;\r\n}\r\n\r\n/* pushes the price to the bottom of each dish column */\r\n.home1-div .price {\r\n  margin-top: auto;\r\n  padding-top: 16px;\r\n  font-family: var(--font-display);\r\n  font-weight: 500;\r\n  font-size: 1.7rem;\r\n  color: var(--marigold);\r\n}\r\n\r\n\r\n/* =========================================================\r\n   3. Closing banner  (the .home-div that is not the hero)\r\n   ========================================================= */\r\n#content > .home-div:not(:first-child) > img {\r\n  width: 100%;\r\n  height: var(--banner-height);\r\n  object-fit: cover;\r\n  object-position: center bottom;\r\n  border-top: 4px solid black;\r\n}\r\n\r\n/* the banner has no text, so hide its empty heading wrapper */\r\n#content > .home-div:not(:first-child) > .home-subDiv {\r\n  display: none;\r\n}\r\n\r\n\r\n/* =========================================================\r\n   Small screens: everything stacks in one column\r\n   */\r\n@media (max-width: 700px) {\r\n  .miniWrapper > .home-div {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .miniWrapper > .home-div > img,\r\n  .miniWrapper > .home-div > .home-subDiv {\r\n    grid-area: auto;\r\n  }\r\n\r\n  .miniWrapper > .home-div > img {\r\n    width: min(100%, 320px);\r\n    justify-self: center;\r\n  }\r\n\r\n  .home1-div {\r\n    grid-template-columns: 1fr;\r\n    grid-template-rows: auto;\r\n    row-gap: 24px;\r\n  }\r\n\r\n  .home1-div > img {\r\n    grid-area: auto;\r\n    width: min(100%, 320px);\r\n    justify-self: center;\r\n  }\r\n\r\n  .home1-div > h1,\r\n  .home1-div .miniDiv,\r\n  .home1-div .miniDiv2 {\r\n    grid-column: 1;\r\n    grid-row: auto;\r\n  }\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/about.css"
/*!***********************!*\
  !*** ./src/about.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_about_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./about.css */ \"./node_modules/css-loader/dist/cjs.js!./src/about.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_about_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_about_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_about_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_about_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/about.css?\n}");

/***/ },

/***/ "./src/iStyle.css"
/*!************************!*\
  !*** ./src/iStyle.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_iStyle_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./iStyle.css */ \"./node_modules/css-loader/dist/cjs.js!./src/iStyle.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_iStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_iStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_iStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_iStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/iStyle.css?\n}");

/***/ },

/***/ "./src/menuStyle.css"
/*!***************************!*\
  !*** ./src/menuStyle.css ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_menuStyle_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./menuStyle.css */ \"./node_modules/css-loader/dist/cjs.js!./src/menuStyle.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_menuStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_menuStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_menuStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_menuStyle_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/menuStyle.css?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/images/about.png"
/*!******************************!*\
  !*** ./src/images/about.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"7d8b98e82ece45e7b46a.png\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/about.png?\n}");

/***/ },

/***/ "./src/images/bir.jpg"
/*!****************************!*\
  !*** ./src/images/bir.jpg ***!
  \****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"8fbd0498d91fe98799fb.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/bir.jpg?\n}");

/***/ },

/***/ "./src/images/butter-c.jpg"
/*!*********************************!*\
  !*** ./src/images/butter-c.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"a69faaec0f99b04f3c16.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/butter-c.jpg?\n}");

/***/ },

/***/ "./src/images/dalMakhani.jpg"
/*!***********************************!*\
  !*** ./src/images/dalMakhani.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"0bb1e1daff769164303d.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/dalMakhani.jpg?\n}");

/***/ },

/***/ "./src/images/gulab-jamun.jpg"
/*!************************************!*\
  !*** ./src/images/gulab-jamun.jpg ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"524f1b9a5b655d87414f.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/gulab-jamun.jpg?\n}");

/***/ },

/***/ "./src/images/hero.png"
/*!*****************************!*\
  !*** ./src/images/hero.png ***!
  \*****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"0d3eee4e03c1ba1c2a97.png\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/hero.png?\n}");

/***/ },

/***/ "./src/images/intro.png"
/*!******************************!*\
  !*** ./src/images/intro.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"4f0a85506010bde44627.png\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/intro.png?\n}");

/***/ },

/***/ "./src/images/masala-d.jpg"
/*!*********************************!*\
  !*** ./src/images/masala-d.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"3de38064291a38b71729.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/masala-d.jpg?\n}");

/***/ },

/***/ "./src/images/pani-puri.jpg"
/*!**********************************!*\
  !*** ./src/images/pani-puri.jpg ***!
  \**********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"510e3a10b8b66ed19296.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/pani-puri.jpg?\n}");

/***/ },

/***/ "./src/images/panner-t.jpg"
/*!*********************************!*\
  !*** ./src/images/panner-t.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"600f59c62ab862313568.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/panner-t.jpg?\n}");

/***/ },

/***/ "./src/images/puri.jpg"
/*!*****************************!*\
  !*** ./src/images/puri.jpg ***!
  \*****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"f2d11f3259490786e423.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/puri.jpg?\n}");

/***/ },

/***/ "./src/images/rasmalai.jpg"
/*!*********************************!*\
  !*** ./src/images/rasmalai.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"5c0f1abbe0ccd05cc701.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/rasmalai.jpg?\n}");

/***/ },

/***/ "./src/images/rogan-josh.jpg"
/*!***********************************!*\
  !*** ./src/images/rogan-josh.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"db9f636ee75b87168b56.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/rogan-josh.jpg?\n}");

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAbout: () => (/* binding */ loadAbout)\n/* harmony export */ });\n/* harmony import */ var _about_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./about.css */ \"./src/about.css\");\n/* harmony import */ var _images_about_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/about.png */ \"./src/images/about.png\");\n \r\n\r\n \r\nconst about = {\r\n    img: _images_about_png__WEBPACK_IMPORTED_MODULE_1__,\r\n    name: \"Laura\",\r\n    des: \"We opened our doors with one simple idea: great food brings people together. Our kitchen cooks with fire, our menu follows the seasons, and our team treats every guest like family.\",\r\n    des2: \"Whether it is a quiet dinner for two or a long table of friends, we hope you leave full and already planning your next visit.\",\r\n}\r\nfunction createEl(tag, { className, text, ...attributes } = {}, ...children) {\r\n  const node = document.createElement(tag);\r\n\r\n  if (className) node.className = className;\r\n\r\n  if (text !== undefined) node.textContent = text;\r\n\r\n  for (const [name, value] of Object.entries(attributes)) {\r\n    node.setAttribute(name, value)\r\n  }\r\n  node.append(...children.flat().filter(Boolean));\r\n  return node;\r\n}\r\n\r\nfunction aaa(item) {\r\n  return createEl(\"div\", { className: \"about-page\" },\r\n    createEl(\"article\", { className: \"about\" },\r\n      createEl(\"div\", { className: \"about-info\" },\r\n        createEl(\"h1\", { className: \"about-name\", text: item.name }),\r\n        createEl(\"p\", { className: \"about-des\", text: item.des }),\r\n        createEl(\"p\", { className: \"about-des\", text: item.des2 })\r\n      ),\r\n      createEl(\"img\", { className: \"about-img\", src: item.img, alt: item.name })\r\n    ),\r\n    createEl(\"footer\", { className: \"about-footer\" },\r\n      createEl(\"p\", { className: \"about-footer-text\", text: \"Plan.R 2026 Dec\" })\r\n    )\r\n  );\r\n}\r\n\r\nfunction h() {\r\n  return aaa(about);\r\n}\r\nconst loadAbout = h;\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/about.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _images_hero_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/hero.png */ \"./src/images/hero.png\");\n/* harmony import */ var _images_intro_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/intro.png */ \"./src/images/intro.png\");\n/* harmony import */ var _images_pani_puri_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/pani-puri.jpg */ \"./src/images/pani-puri.jpg\");\n\r\n\r\n\r\n\r\n\r\n\r\nconst cnt = document.querySelector(\"#content\");\r\n\r\n// const HERO = {\r\n//   image: heroImg,\r\n//   title: \"Laura\",\r\n//   description: \"Experience Art on a Plate\",\r\n// };\r\n\r\n// const INTRO = {\r\n//   image: introImg,\r\n//   title: \"Welcome to Laura\",\r\n//   description: \"Welcome to Laura, where great food meets a warm and inviting atmosphere. Enjoy delicious flavours, freshly prepared dishes, and memorable moments made to be shared. We're delighted to have you here!\",\r\n// };\r\n\r\n// const SPECIAL = {\r\n//   image: paniImg,\r\n//   imageAlt: \"Our daily special dishes\",\r\n//   title: \"Daily Special\",\r\n//   items: [\r\n//     {\r\n//       name: \"Jah Doh\",\r\n//       description:\r\n//         \"Jah Doh is one of the most loved dishes in our state, and it is well known across neighbouring states.\",\r\n//       price: \"₹100\",\r\n//     },\r\n//     {\r\n//       name: \"Doh Khleh\",\r\n//       description:\r\n//         \"If you travel across the states, especially around the east and north, you will come across Doh Khleh. It is as famous as Jah Doh.\",\r\n//       price: \"₹50\",\r\n//     },\r\n//   ],\r\n// };\r\n\r\nfunction h() {\r\n const __void = document.createElement(\"p\");\r\n\r\n\r\n  const info = card({\r\n    image: _images_hero_png__WEBPACK_IMPORTED_MODULE_1__,\r\n    title: \"Laura\",\r\n    des: \"Experience Art on a Plate\",\r\n  });\r\n  const info2 = card({\r\n    image: _images_intro_png__WEBPACK_IMPORTED_MODULE_2__,\r\n    title: \"welcome to Laura\",\r\n    des: \"Welcome to Laura, where great food meets a warm and inviting atmosphere. Enjoy delicious flavors, freshly prepared dishes, and memorable moments made to be shared. We’re delighted to have you here!\",\r\n  });\r\n  const info4 = card({\r\n    image: _images_hero_png__WEBPACK_IMPORTED_MODULE_1__,\r\n  })\r\n\r\n  const info3 = card1();\r\n\r\n  //to wrap info2 and info3\r\n  const miniWrapper = document.createElement(\"div\");\r\n  miniWrapper.classList.add(\"miniWrapper\");\r\n\r\n  miniWrapper.append(info2, info3)\r\n\r\n  cnt.append(info, miniWrapper, info4);\r\n  \r\n  return __void;\r\n}\r\n\r\nfunction card({ image, title, miniTitle, des, price1, price2}) {\r\n  const div1 = document.createElement(\"div\");\r\n  div1.classList.add(\"home-div\");\r\n\r\n  const img = document.createElement(\"img\");\r\n  img.src = image;\r\n  const h1 = document.createElement(\"h1\");\r\n  h1.textContent = title;\r\n  const h2 = document.createElement(\"h2\");\r\n  h2.textContent = des;\r\n  const subDiv1 = document.createElement(\"div\");\r\n  subDiv1.classList.add(\"home-subDiv\");\r\n\r\n  subDiv1.append(h1, h2);\r\n  div1.append(img, subDiv1);\r\n\r\n  return div1;\r\n}\r\n\r\nfunction card1() {\r\n  const div1 = document.createElement(\"div\");\r\n  div1.classList.add(\"home1-div\");\r\n\r\n  const img = document.createElement(\"img\");\r\n  img.src = _images_pani_puri_jpg__WEBPACK_IMPORTED_MODULE_3__;\r\n\r\n  const h1 = document.createElement(\"h1\");\r\n  h1.textContent = \"Daily Special\";\r\n\r\n  //1st card details\r\n  const miniDiv = document.createElement(\"div\");\r\n  miniDiv.classList.add(\"miniDiv\");\r\n  const h2 = document.createElement(\"h2\");\r\n  h2.textContent = \"Jah doh\";\r\n\r\n  const p = document.createElement(\"p\");\r\n  p.textContent = \"Jah doh is one of the most loved in our state, it is well knowd across neghibouring states\";\r\n\r\n  const price = document.createElement(\"p\");\r\n  price.classList.add(\"price\");\r\n  price.textContent = \"₹100\";\r\n\r\n  miniDiv.append(h2, p, price);\r\n\r\n  //2nd card detail\r\n  const miniDiv2 = document.createElement(\"div\");\r\n  miniDiv2.classList.add(\"miniDiv2\");\r\n\r\n  const heading = document.createElement(\"h2\");\r\n  heading.textContent = \"Doh Khleh\";\r\n\r\n  const p1 = document.createElement(\"p\");\r\n  p1.textContent = \"If you are to travel across the states especially around the east and north side, you will come across this thing called doh khleh, it is as famous as Jah Doh\";\r\n\r\n  const price1 = document.createElement(\"p\");\r\n  price1.classList.add(\"price\");\r\n  price1.textContent = \"₹50\";\r\n\r\n  miniDiv2.append(heading, p1, price1);\r\n\r\n  div1.append(img, h1, miniDiv, miniDiv2);\r\n  return div1;\r\n}\r\n\r\nconst loadHome = h;\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _iStyle_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./iStyle.css */ \"./src/iStyle.css\");\n/* harmony import */ var _images_intro_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/intro.png */ \"./src/images/intro.png\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nconst header = document.querySelector(\"header\");\r\nconst content = document.querySelector(\"#content\");\r\nconst buttons = document.querySelectorAll(\"button\");\r\n\r\ncontent.appendChild((0,_home_js__WEBPACK_IMPORTED_MODULE_2__.loadHome)());\r\n\r\nbuttons.forEach(btn => {\r\n  btn.addEventListener(\"click\", (e) => {\r\n    // mark the clicked nav button as the current page\r\n    buttons.forEach(b => {\r\n      b.classList.remove(\"active\");\r\n      b.removeAttribute(\"aria-current\");\r\n    });\r\n    btn.classList.add(\"active\");\r\n    btn.setAttribute(\"aria-current\", \"page\");\r\n\r\n    if (e.target.textContent === \"Home\") {\r\n      content.replaceChildren();\r\n      content.appendChild((0,_home_js__WEBPACK_IMPORTED_MODULE_2__.loadHome)());\r\n    } else if (e.target.textContent === \"Menu\") {\r\n      content.replaceChildren();\r\n      content.appendChild((0,_menu_js__WEBPACK_IMPORTED_MODULE_3__.loadMenu)());\r\n    } else {\r\n      content.replaceChildren();\r\n      content.appendChild((0,_about_js__WEBPACK_IMPORTED_MODULE_4__.loadAbout)());\r\n    }\r\n  })\r\n})\r\n\r\nconst img = document.createElement(\"img\");\r\nimg.src = _images_intro_png__WEBPACK_IMPORTED_MODULE_1__;\r\nheader.appendChild(img);\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\n/* harmony import */ var _menuStyle_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./menuStyle.css */ \"./src/menuStyle.css\");\n/* harmony import */ var _images_pani_puri_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/pani-puri.jpg */ \"./src/images/pani-puri.jpg\");\n/* harmony import */ var _images_panner_t_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/panner-t.jpg */ \"./src/images/panner-t.jpg\");\n/* harmony import */ var _images_masala_d_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/masala-d.jpg */ \"./src/images/masala-d.jpg\");\n/* harmony import */ var _images_puri_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./images/puri.jpg */ \"./src/images/puri.jpg\");\n/* harmony import */ var _images_butter_c_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./images/butter-c.jpg */ \"./src/images/butter-c.jpg\");\n/* harmony import */ var _images_bir_jpg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./images/bir.jpg */ \"./src/images/bir.jpg\");\n/* harmony import */ var _images_rogan_josh_jpg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./images/rogan-josh.jpg */ \"./src/images/rogan-josh.jpg\");\n/* harmony import */ var _images_dalMakhani_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./images/dalMakhani.jpg */ \"./src/images/dalMakhani.jpg\");\n/* harmony import */ var _images_gulab_jamun_jpg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./images/gulab-jamun.jpg */ \"./src/images/gulab-jamun.jpg\");\n/* harmony import */ var _images_rasmalai_jpg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./images/rasmalai.jpg */ \"./src/images/rasmalai.jpg\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n //chole bhaturi\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nconst starters = {\r\n  title: \"Starters\",\r\n  items: [\r\n    { img: _images_pani_puri_jpg__WEBPACK_IMPORTED_MODULE_1__, dish: \"Pani Puri\", des: \"Crispy hollow puris filled with spiced mashed potatoes and chickpeas, served with chilled mint-cilantro and tangy tamarind water.\", price: \"₹80\" },\r\n    { img: _images_panner_t_jpg__WEBPACK_IMPORTED_MODULE_2__, dish: \"Panner Tika\", des: \"Cubes of fresh cottage cheese marinated in spiced yogurt, char-grilled in a tandoor with bell peppers and onions.\", price: \"₹240\" },\r\n  ],\r\n}\r\n\r\nconst second = {\r\n  title: \"Second\",\r\n  items: [\r\n    { img: _images_masala_d_jpg__WEBPACK_IMPORTED_MODULE_3__, dish: \"Masala Dosa\", des: \"A thin, crispy fermented rice and lentil crepe stuffed with lightly spiced potato mash, served with sambar and coconut chutney.\", price: \"₹160\" },\r\n    { img: _images_puri_jpg__WEBPACK_IMPORTED_MODULE_4__, dish: \"Chule Bhaturi (Puri)\", des: \"Fluffy, golden deep-fried bread paired with a hearty, tangy, and aromatic chickpea curry.\", price: \"₹190\" },\r\n  ],\r\n}\r\n\r\nconst main = {\r\n  title: \"Main Dish\",\r\n  items: [\r\n    { img: _images_butter_c_jpg__WEBPACK_IMPORTED_MODULE_5__, dish: \"Butter Chicken\", des: \"Tender tandoor-roasted chicken simmered in a velvety, mildly spiced tomato, butter, and cream gravy.\", price: \"₹320\" },\r\n    { img: _images_bir_jpg__WEBPACK_IMPORTED_MODULE_6__, dish: \"Biryani\", des: \"Fragrant basmati rice slow-cooked with saffron, caramelized onions, fresh herbs, and spiced meat or vegetables, served with raita.\", price: \"₹290\" },\r\n    { img: _images_rogan_josh_jpg__WEBPACK_IMPORTED_MODULE_7__, dish: \"Rogan Josh\", des: \"A rich Kashmiri-style lamb curry slow-braised in a deep red gravy infused with fennel, ginger, and aromatic whole spices.\", price: \"₹360\" },\r\n    { img: _images_dalMakhani_jpg__WEBPACK_IMPORTED_MODULE_8__, dish: \"Dal Makhani\", des: \"Whole black lentils and kidney beans slow-cooked overnight with butter, cream, and mild spices for a smoky, creamy finish.\", price: \"₹250\" },\r\n  ],\r\n}\r\n\r\n\r\nconst desserts = {\r\n  title: \"Desserts\",\r\n  items: [\r\n    { img: _images_gulab_jamun_jpg__WEBPACK_IMPORTED_MODULE_9__, dish: \"Gulab Jamun\", des: \"Soft, golden-brown milk dumplings deep-fried and soaked in a warm rosewater and cardamom sugar syrup.\", price: \"₹100\" },\r\n    { img: _images_rasmalai_jpg__WEBPACK_IMPORTED_MODULE_10__, dish: \"Rasmalai\", des: \"Delicate, spongy cottage cheese patties steeped in chilled, saffron-infused sweet milk and topped with crushed pistachios and almonds.\", price: \"₹130\" },\r\n  ],\r\n}\r\n\r\nfunction createEl(tag, { className, text, ...attributes } = {}, ...childeren) {\r\n  const node = document.createElement(tag);\r\n\r\n  if (className) node.className = className;\r\n\r\n  if (text !== undefined) node.textContent = text;\r\n\r\n  for (const [name, value] of Object.entries(attributes)) {\r\n    node.setAttribute(name, value)\r\n  }\r\n\r\n  node.append(...childeren.flat().filter(Boolean));\r\n  return node;\r\n}\r\n\r\nfunction createMenu(item) {\r\n  return createEl(\"article\", { className: \"menu-card\" }, \r\n    createEl(\"div\", { className: \"menu-info\"},\r\n      createEl(\"div\", { className: \"dish-head\" },\r\n      createEl(\"h3\", { className: \"dish-name\", text: item.dish }),\r\n      createEl(\"span\", { className: \"dish-leader\", \"aria-hidden\": \"true\" }),\r\n      createEl(\"p\", { className: \"dish-price\", text: item.price }),\r\n      ),\r\n      createEl(\"p\", { className: \"dish-des\", text: item.des }),\r\n    ),\r\n    createEl(\"img\", { className: \"dish-img\", src: item.img, alt: item.dish }),\r\n  );\r\n}\r\n\r\nfunction createSection(category) {\r\n  return createEl(\"section\", { className: \"menu-section\" },\r\n    createEl(\"h1\", { className: \"section-title\", text: category.title }),\r\n    createEl(\"div\", { className: \"cards\" },\r\n      category.items.map(createMenu),\r\n    ),\r\n  );\r\n}\r\n\r\nfunction menuPage() {\r\n  return createEl(\"div\", {className: \"menu\" },\r\n    [starters, second, main, desserts].map(createSection)\r\n  );\r\n}\r\n\r\nconst loadMenu = menuPage;\r\n\r\n// Menu (class) is the whole menu page\r\n\r\n// Menu section (class) is the parent of section title and cards\r\n\r\n// Section title is for category title\r\n\r\n// Cards (class) \n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;