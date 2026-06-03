(function () {
  window.registerAppModal = function (templates) {
    Vue.component("app-modal", {
      template: templates["app-modal"],
      props: {
        visible: { type: Boolean, default: false },
        title: { type: String, default: "Konfirmasi" },
        message: { type: String, default: "" },
        confirmLabel: { type: String, default: "Ya, lanjutkan" },
        cancelLabel: { type: String, default: "Batal" }
      }
    });
  };
})();
