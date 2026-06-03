(function () {
  window.SittaFormat = {
    currency: function (value) {
      return "Rp " + Number(value || 0).toLocaleString("id-ID");
    },
    unit: function (value) {
      return Number(value || 0).toLocaleString("id-ID") + " buah";
    },
    longDate: function (value) {
      if (!value) return "-";
      return new Date(value).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    },
    dateTime: function (value) {
      var date = value instanceof Date ? value : new Date(value);
      var day = String(date.getDate()).padStart(2, "0");
      var month = String(date.getMonth() + 1).padStart(2, "0");
      var hours = String(date.getHours()).padStart(2, "0");
      var minutes = String(date.getMinutes()).padStart(2, "0");
      var seconds = String(date.getSeconds()).padStart(2, "0");
      return date.getFullYear() + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds;
    }
  };

  Vue.filter("rupiah", window.SittaFormat.currency);
  Vue.filter("buah", window.SittaFormat.unit);
  Vue.filter("tanggalPanjang", window.SittaFormat.longDate);

  Promise.all([
    window.SittaApi.loadTemplates(),
    window.SittaApi.loadData()
  ]).then(function (result) {
    var templates = result[0];
    var data = result[1];

    window.registerStatusBadge(templates);
    window.registerAppModal(templates);
    window.registerStockTable(templates);
    window.registerDoTracking(templates);
    window.registerOrderForm(templates);

    new Vue({
      el: "#app",
      data: {
        tab: "stok",
        loading: false,
        error: "",
        ready: true,
        upbjjList: data.upbjjList,
        kategoriList: data.kategoriList,
        pengirimanList: data.pengirimanList,
        paketList: data.paket,
        stock: data.stok,
        tracking: data.tracking
      },
      computed: {
        stockAlertCount: function () {
          return this.stock.filter(function (item) {
            return item.qty === 0 || item.qty < item.safety;
          }).length;
        }
      },
      watch: {
        tab: function (value) {
          document.title = "SITTA UT - " + (value === "stok" ? "Stok" : value === "tracking" ? "Tracking DO" : "Input Order");
        },
        stockAlertCount: function (value) {
          if (value > 0 && this.tab === "stok") {
            console.info("Ada " + value + " item yang perlu dipantau untuk reorder.");
          }
        }
      },
      methods: {
        createStock: function (item) {
          this.stock.push(item);
        },
        updateStock: function (item) {
          var index = this.stock.findIndex(function (row) {
            return row.kode === item.kode;
          });
          if (index !== -1) {
            this.$set(this.stock, index, item);
          }
        },
        deleteStock: function (kode) {
          this.stock = this.stock.filter(function (item) {
            return item.kode !== kode;
          });
        },
        addOrder: function (order) {
          this.tracking.unshift(order);
          this.tab = "tracking";
        },
        addProgress: function (payload) {
          var order = this.tracking.find(function (item) {
            return item.nomor === payload.nomor;
          });
          if (!order) {
            return;
          }
          order.perjalanan.push({
            waktu: window.SittaFormat.dateTime(new Date()),
            keterangan: payload.keterangan
          });
          order.status = "Dalam Perjalanan";
        }
      }
    });
  }).catch(function (error) {
    document.getElementById("app").innerHTML = "<section class=\"empty-state error-state\">" + error.message + "</section>";
  });
})();
