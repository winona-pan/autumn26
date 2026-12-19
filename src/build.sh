#!/bin/sh
cd "$(dirname "$0")"
{
  cat head.html
  echo '<header class="top"><div class="topin"><span class="brand" id="brand"><span class="brandt">26 秋季複習本</span></span><nav id="stabs" aria-label="科目"></nav><div id="hud"></div></div></header>'
  echo '<main id="main"></main>'
  echo '<script>'
  echo 'const DATA = {};'
  cat d_deriv.js d_invest.js d_law.js d_law_case.js d_law_sum.js d_mgmt.js d_mgmt2.js gen.js figs.js widgets.js formulas.js d_basic.js d_re.js d_re2.js d_re3.js d_re4.js d_re5.js d_re_groups.js d_terms2.js q_terms.js en.js sound.js games.js arcade.js more.js q_more.js d_deriv7.js d_deriv_steps.js d_deriv_cheat.js d_deriv_exam.js d_deriv_fml.js q_mgmt.js q_mgmt2.js q_mgmt_must.js q_mgmt3.js q_re.js fun.js pages.js d_cfa1.js d_cfa2.js d_cfa3.js d_cfa4.js d_cfa_q.js d_cfa_q2.js term.js f_mgmt.js fq_mgmt.js f_law.js f_invest.js f_deriv.js f_deriv2.js f_deriv_hw.js d_deriv_final.js cfa.js plan.js units.js media.js richpaste.js notes.js lawcase.js sync.js app.js
  echo 'document.getElementById("brand").insertAdjacentHTML("afterbegin", PIG("happy", 34));'
  echo '</script>'
} > ../review.html
{ cat <<'HEAD'
<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#4f8ff7">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="複習本">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<link rel="icon" type="image/png" sizes="32x32" href="icons/icon-32.png">
<link rel="manifest" href="manifest.webmanifest">
<style>body{margin:0}:root{padding-top:env(safe-area-inset-top,0px)}</style>
</head><body>
HEAD
cat ../review.html
echo "<script>if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});</script>"
echo "</body></html>"; } > ../index.html
