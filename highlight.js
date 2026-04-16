(function () {
  var RULES = [
    [/;[^\n]*/g, "cmt"],
    [/"(?:[^"\\]|\\.)*"/g, "str"],
    [/->/g, "arrow"],
    [/\|>/g, "pipe"],
    [/\b(str|fs|io|env|http|db|json|exec|map|args|exit|signal|proc|ws|async|compress|uuid|image|reflect|hash|time|regex|eval|llm|mcp|agent|swarm)\b(?=\.)/g, "dot-call"],
    [/\b(fn|let|mut|ret|ty|use|mod|for|while|if|else|match|try|break|continue|in|effects|pre|post|extern)\b/g, "kw"],
    [/\b(i8|i16|i32|i64|u8|u16|u32|u64|f32|f64|bool|str|bytes|ptr|array)\b/g, "type"],
    [/\b(println|eprintln|print|len|push|sort|filter|reduce|each|spawn|await|await_all|parallel_map|parallel_each|timeout|type_of|to_str|int|float|is_ok|is_err|unwrap|unwrap_or|expect|Ok|Err|true|false|void)\b/g, "builtin"],
    [/\b\d+(\.\d+)?\b/g, "num"]
  ];

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(code) {
    var regions = [];

    for (var r = 0; r < RULES.length; r++) {
      var re = RULES[r][0], cls = RULES[r][1];
      re.lastIndex = 0;
      var m;
      while ((m = re.exec(code)) !== null) {
        var s = m.index, e = s + m[0].length, ok = true;
        for (var j = 0; j < regions.length; j++) {
          if (s < regions[j][1] && e > regions[j][0]) { ok = false; break; }
        }
        if (ok) regions.push([s, e, cls, m[0]]);
      }
    }

    regions.sort(function (a, b) { return a[0] - b[0]; });

    var out = "", pos = 0;
    for (var i = 0; i < regions.length; i++) {
      if (regions[i][0] > pos) out += esc(code.substring(pos, regions[i][0]));
      out += '<span class="' + regions[i][2] + '">' + esc(regions[i][3]) + '</span>';
      pos = regions[i][1];
    }
    if (pos < code.length) out += esc(code.substring(pos));
    return out;
  }

  function run() {
    var blocks = document.querySelectorAll("pre code.lang-a");
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].innerHTML = highlight(blocks[i].textContent);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
