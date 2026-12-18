// Numbers the sections of a post and fills <nav class="toc"> from them.
// Each <section> in <main> is one numbered part: its <h2> becomes "1. Title", and
// each <h3> inside it is listed in the contents as "1.a Title"
(function () {
  function slug(text) {
    return text.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-") || "section";
  }
  function link(href, text, bold) {
    var a = document.createElement("a");
    a.href = "#" + href;
    if (bold) {
      var b = document.createElement("strong");
      b.textContent = text;
      a.appendChild(b);
    } else {
      a.textContent = text;
    }
    return a;
  }
  var letters = "abcdefghijklmnopqrstuvwxyz";
  var toc = document.querySelector("nav.toc");
  var list = document.createElement("ol");
  list.className = "toc-list";
  var n = 0;
  document.querySelectorAll("main > section").forEach(function (sec) {
    var h2 = sec.querySelector("h2");
    if (!h2) return;
    n += 1;
    h2.id = h2.id || slug(h2.textContent);
    var li = document.createElement("li");
    li.appendChild(link(h2.id, n + ". " + h2.textContent, true));
    h2.textContent = n + ". " + h2.textContent;
    var subs = sec.querySelectorAll("h3");
    if (subs.length) {
      var sub = document.createElement("ol");
      sub.className = "toc-sublist";
      subs.forEach(function (h3, j) {
        var tag = n + "." + letters[j];
        h3.id = h3.id || h2.id + "--" + slug(h3.textContent);
        var sli = document.createElement("li");
        sli.appendChild(link(h3.id, tag + " " + h3.textContent, false));
        sub.appendChild(sli);
      });
      li.appendChild(sub);
    }
    list.appendChild(li);
  });
  if (toc && list.children.length > 1) toc.appendChild(list);
})();
