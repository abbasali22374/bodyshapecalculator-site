/* Quick body shape test on the shape guides. Same rules (inches) as the body type calculator. */
(function () {
  'use strict';
  var root = document.querySelector('.shape-check'); if (!root) return;
  var want = root.getAttribute('data-shape').split(','), name = root.getAttribute('data-name');
  var f = root.querySelectorAll('input'), out = root.querySelector('.shape-check-out'), unit = 'in';
  var S = { hourglass: ['hourglass', '/hourglass-body-shape/'], top: ['top hourglass', '/hourglass-body-shape/'], bottom: ['bottom hourglass', '/hourglass-body-shape/'], apple: ['apple', '/apple-body-shape/'], pear: ['pear', '/pear-body-shape/'], inverted: ['inverted triangle', '/inverted-triangle-body-shape/'], rectangle: ['rectangle', '/body-shapes/'] };
  function cls(B, W, H) {
    var bh = B - H, hb = H - B, bw = B - W, hw = H - W;
    if (bh <= 1 && hb < 3.6 && (bw >= 9 || hw >= 10)) return 'hourglass';
    if (hb >= 3.6 && hb < 10 && hw >= 9) return 'bottom';
    if (bh > 1 && bh < 10 && bw >= 9) return 'top';
    if (Math.abs(bh) < 3.6 && W >= B - 2 && W >= H - 2) return 'apple';
    if (hb >= 3.6 && hw < 9) return 'pear';
    if (bh >= 3.6 && bw < 9) return 'inverted';
    return 'rectangle';
  }
  function run() {
    var v = [].map.call(f, function (e) { return parseFloat(String(e.value).replace(',', '.')) / (unit === 'cm' ? 2.54 : 1); });
    if (!v.every(function (x) { return x >= 17 && x <= 75; })) { out.textContent = v.some(isFinite) ? 'Enter all three measurements in ' + (unit === 'in' ? 'inches.' : 'centimeters.') : ''; return; }
    if (unit === 'cm') v = v.map(function (x) { return Math.round(x * 2) / 2; }); // whole cm to the nearest half inch
    var id = cls(v[0], v[1], v[2]), hit = want.indexOf(id) > -1, s = S[id], an = /^([aeiou]|hour)/.test(s[0]) ? 'an ' : 'a ';
    var raw = [].map.call(f, function (e) { return parseFloat(e.value); }).join('-') + (unit === 'cm' ? 'cm' : '');
    out.innerHTML = (hit ? '<b>Yes.</b> By the measurement rules you have ' + an + '<b>' + s[0] + '</b> shape.' : '<b>Not quite.</b> Your numbers fit ' + an + '<b>' + s[0] + '</b> shape rather than ' + name + '. <a href="' + s[1] + '">See that shape</a>.') +
      ' <a href="/bust-waist-hip-measurements/#' + raw + '">View your measurements in 3D</a>';
  }
  root.addEventListener('input', run);
  root.querySelector('button').addEventListener('click', function () {
    var k = unit === 'in' ? 2.54 : 1 / 2.54; unit = unit === 'in' ? 'cm' : 'in';
    [].forEach.call(f, function (e) { var x = parseFloat(e.value); if (isFinite(x)) e.value = Math.round(x * k * 10) / 10; });
    [].forEach.call(root.querySelectorAll('i'), function (e) { e.textContent = unit; });
    this.textContent = unit === 'in' ? 'Use cm' : 'Use inches'; run();
  });
})();
