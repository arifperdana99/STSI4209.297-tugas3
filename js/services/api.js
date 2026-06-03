(function () {
  var templateFiles = {
    "stock-table": "templates/stock-table.html",
    "do-tracking": "templates/do-tracking.html",
    "order-form": "templates/order-form.html",
    "status-badge": "templates/status-badge.html",
    "app-modal": "templates/app-modal.html"
  };

  function fetchJson(path) {
    return fetch(path).then(function (response) {
      if (!response.ok) {
        throw new Error("Gagal memuat " + path);
      }
      return response.json();
    });
  }

  function fetchText(path) {
    return fetch(path).then(function (response) {
      if (!response.ok) {
        throw new Error("Gagal memuat template " + path);
      }
      return response.text();
    });
  }

  function normalizeTracking(rows) {
    var seen = {};
    return (rows || []).reduce(function (result, row) {
      Object.keys(row).forEach(function (nomor) {
        var item = row[nomor];
        var duplicateKey = nomor + "|" + item.nim + "|" + item.paket + "|" + item.tanggalKirim;
        if (seen[duplicateKey]) {
          return;
        }
        seen[duplicateKey] = true;
        result.push(Object.assign({ nomor: nomor }, item));
      });
      return result;
    }, []);
  }

  window.SittaApi = {
    loadData: function () {
      return fetchJson("data/dataBahanAjar.json")
        .catch(function () {
          return fetchJson("dataBahanAjar.json");
        })
        .then(function (data) {
          return {
            upbjjList: data.upbjjList || [],
            kategoriList: data.kategoriList || [],
            pengirimanList: data.pengirimanList || [],
            paket: data.paket || [],
            stok: data.stok || [],
            tracking: normalizeTracking(data.tracking)
          };
        });
    },
    loadTemplates: function () {
      var names = Object.keys(templateFiles);
      return Promise.all(names.map(function (name) {
        return fetchText(templateFiles[name]).then(function (template) {
          return [name, template];
        });
      })).then(function (pairs) {
        return pairs.reduce(function (templates, pair) {
          templates[pair[0]] = pair[1];
          return templates;
        }, {});
      });
    }
  };
})();
