(function () {
  window.registerDoTracking = function (templates) {
    Vue.component("do-tracking", {
      template: templates["do-tracking"],
      props: {
        tracking: { type: Array, required: true },
        paketList: { type: Array, required: true }
      },
      data: function () {
        return {
          searchMode: "nomor",
          searchQuery: "",
          selectedNomor: "",
          progressText: "",
          searchHint: "Masukkan nomor DO atau NIM lalu tekan Enter.",
          progressError: ""
        };
      },
      computed: {
        results: function () {
          var query = this.searchQuery.trim().toLowerCase();
          if (!query) {
            return this.tracking;
          }
          return this.tracking.filter(function (item) {
            if (this.searchMode === "nim") {
              return item.nim.toLowerCase().indexOf(query) !== -1;
            }
            return item.nomor.toLowerCase().indexOf(query) !== -1;
          }, this);
        },
        selectedOrder: function () {
          return this.tracking.find(function (item) {
            return item.nomor === this.selectedNomor;
          }, this) || this.results[0] || null;
        },
        selectedPackage: function () {
          if (!this.selectedOrder) {
            return null;
          }
          return this.paketList.find(function (paket) {
            return paket.kode === this.selectedOrder.paket;
          }, this);
        },
        selectedMeta: function () {
          if (!this.selectedOrder) {
            return {};
          }
          return {
            "Nomor DO": this.selectedOrder.nomor,
            "NIM": this.selectedOrder.nim,
            "Nama": this.selectedOrder.nama,
            "Ekspedisi": this.selectedOrder.ekspedisi,
            "Status": this.selectedOrder.status
          };
        }
      },
      watch: {
        searchQuery: function (value) {
          this.searchHint = value
            ? "Tekan Enter untuk menjalankan pencarian, Esc untuk reset."
            : "Masukkan nomor DO atau NIM lalu tekan Enter.";
        },
        results: function (value) {
          this.selectedNomor = value[0] ? value[0].nomor : "";
        }
      },
      methods: {
        submitSearch: function () {
          this.selectedNomor = this.results[0] ? this.results[0].nomor : "";
        },
        clearSearch: function () {
          this.searchQuery = "";
          this.selectedNomor = "";
        },
        chooseOrder: function (nomor) {
          this.selectedNomor = nomor;
        },
        addProgress: function () {
          if (!this.selectedOrder) {
            return;
          }
          if (!this.progressText.trim()) {
            this.progressError = "Keterangan perjalanan wajib diisi.";
            return;
          }
          this.$emit("add-progress", {
            nomor: this.selectedOrder.nomor,
            keterangan: this.progressText.trim()
          });
          this.progressText = "";
          this.progressError = "";
        }
      }
    });
  };
})();
