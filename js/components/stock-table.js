(function () {
  function emptyForm() {
    return {
      kode: "",
      judul: "",
      kategori: "",
      upbjj: "",
      lokasiRak: "",
      harga: 0,
      qty: 0,
      safety: 0,
      catatanHTML: ""
    };
  }

  window.registerStockTable = function (templates) {
    Vue.component("ba-stock-table", {
      template: templates["stock-table"],
      props: {
        stock: { type: Array, required: true },
        upbjjList: { type: Array, required: true },
        kategoriList: { type: Array, required: true }
      },
      data: function () {
        return {
          filters: {
            upbjj: "",
            kategori: "",
            lowOnly: false,
            emptyOnly: false,
            sortBy: "judul"
          },
          form: emptyForm(),
          errors: {},
          editingKode: "",
          deleteCandidate: null,
          filterNotice: ""
        };
      },
      computed: {
        visibleKategori: function () {
          if (!this.filters.upbjj) {
            return [];
          }
          var selected = this.filters.upbjj;
          var categories = this.stock
            .filter(function (item) { return item.upbjj === selected; })
            .map(function (item) { return item.kategori; });
          return Array.from(new Set(categories));
        },
        displayedStock: function () {
          var filtered = this.stock.filter(function (item) {
            var matchUpbjj = !this.filters.upbjj || item.upbjj === this.filters.upbjj;
            var matchKategori = !this.filters.kategori || item.kategori === this.filters.kategori;
            var matchLow = !this.filters.lowOnly || item.qty < item.safety;
            var matchEmpty = !this.filters.emptyOnly || item.qty === 0;
            return matchUpbjj && matchKategori && matchLow && matchEmpty;
          }, this);

          return filtered.slice().sort(function (a, b) {
            if (this.filters.sortBy === "qty" || this.filters.sortBy === "harga") {
              return a[this.filters.sortBy] - b[this.filters.sortBy];
            }
            return String(a.judul).localeCompare(String(b.judul));
          }.bind(this));
        },
        formTitle: function () {
          return this.editingKode ? "Update Stok Bahan Ajar" : "Tambah Stok Bahan Ajar";
        }
      },
      watch: {
        "filters.upbjj": function (value) {
          this.filters.kategori = "";
          this.filterNotice = value
            ? "Filter kategori aktif setelah UT-Daerah dipilih."
            : "Pilih UT-Daerah untuk membuka filter kategori.";
        },
        "filters.emptyOnly": function (value) {
          if (value) {
            this.filters.lowOnly = false;
          }
        },
        "filters.lowOnly": function (value) {
          if (value) {
            this.filters.emptyOnly = false;
          }
        }
      },
      methods: {
        resetFilters: function () {
          this.filters = {
            upbjj: "",
            kategori: "",
            lowOnly: false,
            emptyOnly: false,
            sortBy: "judul"
          };
        },
        validate: function () {
          var errors = {};
          if (!this.form.kode.trim()) errors.kode = "Kode wajib diisi.";
          if (!this.form.judul.trim()) errors.judul = "Judul wajib diisi.";
          if (!this.form.kategori) errors.kategori = "Kategori wajib dipilih.";
          if (!this.form.upbjj) errors.upbjj = "UT-Daerah wajib dipilih.";
          if (!this.form.lokasiRak.trim()) errors.lokasiRak = "Lokasi rak wajib diisi.";
          if (Number(this.form.harga) <= 0) errors.harga = "Harga harus lebih dari 0.";
          if (Number(this.form.qty) < 0) errors.qty = "Qty tidak boleh negatif.";
          if (Number(this.form.safety) < 0) errors.safety = "Safety tidak boleh negatif.";
          if (!this.editingKode && this.stock.some(function (item) { return item.kode === this.form.kode.trim(); }, this)) {
            errors.kode = "Kode sudah ada.";
          }
          this.errors = errors;
          return Object.keys(errors).length === 0;
        },
        submitForm: function () {
          if (!this.validate()) {
            return;
          }
          var payload = {
            kode: this.form.kode.trim().toUpperCase(),
            judul: this.form.judul.trim(),
            kategori: this.form.kategori,
            upbjj: this.form.upbjj,
            lokasiRak: this.form.lokasiRak.trim(),
            harga: Number(this.form.harga),
            qty: Number(this.form.qty),
            safety: Number(this.form.safety),
            catatanHTML: this.form.catatanHTML.trim()
          };
          this.$emit(this.editingKode ? "update-stock" : "create-stock", payload);
          this.cancelEdit();
        },
        editItem: function (item) {
          this.editingKode = item.kode;
          this.form = Object.assign({}, item);
          this.errors = {};
        },
        cancelEdit: function () {
          this.form = emptyForm();
          this.editingKode = "";
          this.errors = {};
        },
        askDelete: function (item) {
          this.deleteCandidate = item;
        },
        confirmDelete: function () {
          if (this.deleteCandidate) {
            this.$emit("delete-stock", this.deleteCandidate.kode);
          }
          this.deleteCandidate = null;
        }
      }
    });
  };
})();
