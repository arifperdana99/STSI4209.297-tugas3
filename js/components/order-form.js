(function () {
  function todayInputValue() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function blankOrder() {
    return {
      nim: "",
      nama: "",
      ekspedisi: "",
      paket: "",
      tanggalKirim: todayInputValue()
    };
  }

  window.registerOrderForm = function (templates) {
    Vue.component("order-form", {
      template: templates["order-form"],
      props: {
        tracking: { type: Array, required: true },
        paketList: { type: Array, required: true },
        pengirimanList: { type: Array, required: true }
      },
      data: function () {
        return {
          form: blankOrder(),
          errors: {},
          savedMessage: ""
        };
      },
      computed: {
        selectedPackage: function () {
          return this.paketList.find(function (paket) {
            return paket.kode === this.form.paket;
          }, this);
        },
        nextNomor: function () {
          var year = new Date().getFullYear();
          var prefix = "DO" + year + "-";
          var current = this.tracking
            .filter(function (item) { return item.nomor.indexOf(prefix) === 0; })
            .map(function (item) { return Number(item.nomor.split("-")[1]); })
            .filter(function (number) { return !isNaN(number); });
          var next = current.length ? Math.max.apply(null, current) + 1 : 1;
          return prefix + String(next).padStart(4, "0");
        },
        totalHarga: function () {
          return this.selectedPackage ? this.selectedPackage.harga : 0;
        }
      },
      watch: {
        "form.paket": function () {
          this.savedMessage = "";
        },
        "form.nim": function (value) {
          if (value && !/^\d+$/.test(value)) {
            this.errors = Object.assign({}, this.errors, { nim: "NIM hanya boleh angka." });
          }
        }
      },
      methods: {
        validate: function () {
          var errors = {};
          if (!/^\d{6,}$/.test(this.form.nim.trim())) errors.nim = "NIM minimal 6 digit angka.";
          if (!this.form.nama.trim()) errors.nama = "Nama wajib diisi.";
          if (!this.form.ekspedisi) errors.ekspedisi = "Ekspedisi wajib dipilih.";
          if (!this.form.paket) errors.paket = "Paket bahan ajar wajib dipilih.";
          if (!this.form.tanggalKirim) errors.tanggalKirim = "Tanggal kirim wajib diisi.";
          this.errors = errors;
          return Object.keys(errors).length === 0;
        },
        submitOrder: function () {
          if (!this.validate()) {
            return;
          }
          var paket = this.selectedPackage;
          var payload = {
            nomor: this.nextNomor,
            nim: this.form.nim.trim(),
            nama: this.form.nama.trim(),
            status: "Diproses",
            ekspedisi: this.form.ekspedisi,
            tanggalKirim: this.form.tanggalKirim,
            paket: paket.kode,
            total: paket.harga,
            perjalanan: [
              {
                waktu: window.SittaFormat.dateTime(new Date()),
                keterangan: "Order dibuat oleh petugas UT"
              }
            ]
          };
          this.$emit("add-order", payload);
          this.savedMessage = "Delivery order " + payload.nomor + " berhasil dibuat.";
          this.form = blankOrder();
          this.errors = {};
        }
      }
    });
  };
})();
