/* Himay SSO widget stub. Real endpoint wired in layout.tsx via window.HimaySsoConfig.
   On this portfolio/demo site the SSO widget is a safe no-op (tracking OFF per
   R25). Frontend Builder (Stage 3) may replace with the real integration. */
(function () {
  window.HimaySso = window.HimaySso || {
    open: function () {},
    close: function () {},
    user: null,
  };
})();
