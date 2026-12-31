(function () {
  var host = document.getElementById("host");
  var loadedAt = document.getElementById("loaded-at");
  var protocol = document.getElementById("protocol");
  if (host) host.textContent = window.location.hostname || "local-preview";
  if (protocol) protocol.textContent = window.location.protocol === "https:" ? "HTTPS 安全连接" : "HTTP 本地预览";
  if (loadedAt) loadedAt.textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
})();
