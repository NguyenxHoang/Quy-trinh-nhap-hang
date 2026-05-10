/**
 * Quản lý nhập kho — dữ liệu phiên làm việc (sessionStorage, phía trình duyệt).
 */
(function () {
  var STORAGE = {
    receipt: "qt_receipt_v1",
    products: "qt_products_v1",
  };

  function safeParse(json, fallback) {
    try {
      var v = JSON.parse(json);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  window.QTStore = {
    getReceipt: function () {
      return safeParse(sessionStorage.getItem(STORAGE.receipt), null);
    },
    setReceipt: function (obj) {
      sessionStorage.setItem(STORAGE.receipt, JSON.stringify(obj));
    },
    clearReceipt: function () {
      sessionStorage.removeItem(STORAGE.receipt);
    },
    getProducts: function () {
      return safeParse(sessionStorage.getItem(STORAGE.products), []);
    },
    setProducts: function (arr) {
      sessionStorage.setItem(STORAGE.products, JSON.stringify(arr || []));
    },
    clearProducts: function () {
      sessionStorage.removeItem(STORAGE.products);
    },
    resetAll: function () {
      sessionStorage.removeItem(STORAGE.receipt);
      sessionStorage.removeItem(STORAGE.products);
    },
  };

  window.QTUi = {
    toast: function (message, type) {
      var host = document.getElementById("toast-host");
      if (!host) {
        host = document.createElement("div");
        host.id = "toast-host";
        host.className = "toast-host";
        document.body.appendChild(host);
      }
      var el = document.createElement("div");
      el.className = "toast " + (type === "error" ? "toast--err" : "toast--ok");
      el.textContent = message;
      host.appendChild(el);
      setTimeout(function () {
        el.remove();
      }, 3200);
    },
    setActiveNav: function (slug) {
      document.querySelectorAll(".nav-steps a[data-step]").forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("data-step") === slug);
      });
    },
  };
})();
