/* ==========================================================================
   THE FORMULA | التركيبة — Application Entry Point
   Pure static Vanilla JS initialization (Zero build dependencies)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  if (window.FormulaNav) {
    window.FormulaNav.init();
  }
  if (window.FormulaInteractions) {
    window.FormulaInteractions.init();
  }
  if (window.FormulaLang) {
    window.FormulaLang.init();
  }
});
