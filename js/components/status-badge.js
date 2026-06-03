(function () {
  window.registerStatusBadge = function (templates) {
    Vue.component("status-badge", {
      template: templates["status-badge"],
      props: {
        qty: { type: Number, required: true },
        safety: { type: Number, required: true },
        catatan: { type: String, default: "" }
      },
      data: function () {
        return {
          hover: false
        };
      },
      computed: {
        status: function () {
          if (this.qty === 0) {
            return "Kosong";
          }
          if (this.qty < this.safety) {
            return "Menipis";
          }
          return "Aman";
        },
        toneClass: function () {
          return "status-" + this.status.toLowerCase();
        },
        symbol: function () {
          if (this.status === "Kosong") {
            return "!";
          }
          if (this.status === "Menipis") {
            return "^";
          }
          return "✓";
        }
      }
    });
  };
})();
