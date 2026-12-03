(function () {
  try {
    var params = new URLSearchParams(location.search);
    var noCount = params.get("no-count");
    var changed = false;

    if (noCount === "SZyCwjKd3q") {
      localStorage.setItem("cocoon_no_count", "1");
      changed = true;
    } else if (noCount === "off") {
      localStorage.removeItem("cocoon_no_count");
      changed = true;
    }

    if (changed) {
      params.delete("no-count");
      var qs = params.toString();
      var cleanUrl = location.pathname + (qs ? "?" + qs : "") + location.hash;
      history.replaceState(history.state, "", cleanUrl);
    }

    if (localStorage.getItem("cocoon_no_count") === "1") {
      // Cloudflare injects the Web Analytics beacon at the edge, after this
      // script runs, so we can't remove its <script> tag directly — block it
      // with a CSP instead, declared before the parser reaches that tag.
      document.write('<meta http-equiv="Content-Security-Policy" content="script-src \'self\' \'unsafe-inline\'; connect-src \'self\'">');
    }
  } catch (e) {
    // localStorage unavailable/blocked — do nothing, page behaves normally
  }
})();
