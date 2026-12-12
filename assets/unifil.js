/* Illustrazioni originali in SVG (nessun emblema o logo ufficiale) */
window.U = (function () {
  var f = function (c) { return 'style="fill:' + c + '"'; };
  var s = function (c, w) { return 'style="fill:none;stroke:' + c + ';stroke-width:' + (w || 1.5) + ';stroke-linecap:round"'; };
  return {
    // casco: cupola e tesa, centrato in 0,0
    helmet: function (c) {
      return '<path d="M-8 3C-8 -9 8 -9 8 3Z" ' + f(c || "var(--blue)") + '/><rect x="-11" y="2.5" width="22" height="3" rx="1.5" ' + f(c || "var(--blue)") + '/><path d="M-6 6q6 5 12 0" ' + s("var(--ink-2)", 1) + '/>';
    },
    // figura con casco o berretto, piedi in 0,0
    person: function (c) {
      return '<circle cx="0" cy="-19" r="4.2" ' + f("var(--grey)") + '/><path d="M-5 -20c0 -8 10 -8 10 0z" ' + f(c) + '/><path d="M-5.5 -13h11l1 8h-3l-1 5h-5l-1 -5h-3z" ' + f(c) + '/>';
    },
    boat: function (c) {
      return '<path d="M-20 0h40l-6 8h-28z" ' + f(c) + '/><rect x="-7" y="-8" width="13" height="8" ' + f(c) + '/><path d="M1 -8v-9" ' + s(c) + '/>';
    },
    drone: function (c) {
      return '<rect x="-7" y="-3" width="14" height="7" rx="3" ' + f(c) + '/><path d="M-7 -1h-8M7 -1h8M-15 -1v-4M15 -1v-4" ' + s(c) + '/><ellipse class="u-spin" cx="-15" cy="-6" rx="8" ry="1.3" ' + f("var(--ink-2)") + '/><ellipse class="u-spin" cx="15" cy="-6" rx="8" ry="1.3" ' + f("var(--ink-2)") + '/>';
    },
    waves: function (x0, x1, y) {
      var d = "M" + x0 + " " + y;
      for (var x = x0; x < x1 + 40; x += 40) d += "q10 -5 20 0t20 0";
      return '<g class="u-wave"><path d="' + d + '" ' + s("var(--blue-4)") + '/></g>';
    }
  };
})();
