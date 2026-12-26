// Draws the visitors page from the records saved by track.js.
(async function () {
    'use strict';
    var MAX_ROWS = 5000; // Must match the limit in database.rules.json
    var BLUE = '#2563eb';
    var $ = function (id) { return document.getElementById(id); };

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text; // textContent, so saved text can never run as HTML
        return node;
    }
    function message(text) {
        $('status').textContent = text;
        $('status').classList.toggle('hidden', !text);
    }
    var names = new Intl.DisplayNames(['en'], { type: 'region' });
    function country(cc) { try { return names.of(cc); } catch (e) { return cc; } }
    function label(v) { return [v.city, country(v.cc)].filter(Boolean).join(', '); }
    function pageName(p) { return p === '/' ? 'Home' : p.slice(1); }
    function tally(rows, key) {
        var counts = new Map();
        rows.forEach(function (v) { counts.set(key(v), (counts.get(key(v)) || 0) + 1); });
        return Array.from(counts).sort(function (a, b) { return b[1] - a[1]; });
    }

    // ---- Map ----
    var map = L.map('map', { worldCopyJump: true, minZoom: 1, maxZoom: 8 }).setView([22, 20], $('map').clientWidth < 600 ? 1 : 2);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 8,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    function drawMap(rows, me) {
        var spots = new Map();
        rows.forEach(function (v) {
            var k = v.lat + ',' + v.lng;
            if (!spots.has(k)) spots.set(k, { v: v, n: 0 });
            spots.get(k).n++;
        });
        spots.forEach(function (s) {
            L.circleMarker([s.v.lat, s.v.lng], {
                radius: Math.min(5 + Math.sqrt(s.n), 16), color: '#fff', weight: 1.5, fillColor: BLUE, fillOpacity: 0.65
            }).addTo(map).bindTooltip(el('span', '', label(s.v) + ': ' + s.n + (s.n === 1 ? ' visit' : ' visits')));
        });
        if (me) {
            L.circleMarker([me.lat, me.lng], { radius: 9, color: '#111827', weight: 3, fillColor: '#fff', fillOpacity: 1 })
                .addTo(map).bindTooltip(el('span', '', label(me) + ' (you, approximately)'));
        }
    }

    // ---- Bars ----
    function drawBars(box, counts, limit) {
        var top = counts.slice(0, limit);
        var rest = counts.slice(limit).reduce(function (sum, c) { return sum + c[1]; }, 0);
        if (rest) top.push(['Others', rest]);
        if (!top.length) return box.appendChild(el('p', 'text-gray-600 text-sm', 'Nothing recorded yet.'));
        var max = Math.max.apply(null, top.map(function (c) { return c[1]; }));
        top.forEach(function (c) {
            var row = el('div', 'flex items-center text-sm mb-2');
            row.appendChild(el('span', 'w-32 flex-shrink-0 truncate text-gray-700', c[0])).title = c[0];
            var track = row.appendChild(el('span', 'flex-1 mx-2'));
            var bar = track.appendChild(el('span', 'block h-3 rounded-r'));
            bar.style.cssText = 'background:' + BLUE + ';min-width:2px;width:' + (c[1] / max * 100) + '%';
            row.appendChild(el('span', 'w-10 text-right text-gray-700', c[1].toLocaleString()));
            box.appendChild(row);
        });
    }

    // ---- Line chart: running total of unique visitors ----
    function drawChart(rows) {
        var box = $('chart'), DAY = 864e5, perDay = {};
        function dayOf(t) { var d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); }
        function show(day) { return new Date(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); }
        rows.forEach(function (v) { if (v.first) perDay[dayOf(v.t)] = (perDay[dayOf(v.t)] || 0) + 1; });
        var points = [], total = 0;
        for (var d = dayOf(rows[0].t); d <= dayOf(Date.now()); d += DAY) points.push([d, total += perDay[d] || 0]);
        if (points.length < 2 || !total) {
            box.replaceChildren(el('p', 'text-gray-600 text-sm', 'The chart appears after the second day of visits.'));
            return;
        }

        function svg(tag, attrs, text) {
            var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
            for (var a in attrs) n.setAttribute(a, attrs[a]);
            if (text != null) n.textContent = text;
            return n;
        }
        function render() {
            var W = box.clientWidth, H = 220, left = 40, right = 14, top = 12, bottom = 28;
            var step = Math.pow(10, Math.floor(Math.log10(total)));
            if (total / step < 2) step /= 5; else if (total / step < 5) step /= 2;
            step = Math.max(1, Math.ceil(step));
            var yMax = Math.ceil(total / step) * step;
            var x = function (i) { return left + i / (points.length - 1) * (W - left - right); };
            var y = function (v) { return H - bottom - v / yMax * (H - top - bottom); };
            var root = svg('svg', { width: W, height: H, role: 'img', 'aria-label': 'Unique visitors over time, now ' + total });
            for (var v = 0; v <= yMax; v += step) {
                root.appendChild(svg('line', { x1: left, x2: W - right, y1: y(v), y2: y(v), stroke: '#e5e7eb' }));
                root.appendChild(svg('text', { x: left - 8, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 12, fill: '#6b7280' }, v.toLocaleString()));
            }
            [[0, 'start'], [points.length - 1, 'end']].forEach(function (p) {
                root.appendChild(svg('text', { x: x(p[0]), y: H - 8, 'text-anchor': p[1], 'font-size': 12, fill: '#6b7280' }, show(points[p[0]][0])));
            });
            root.appendChild(svg('path', {
                d: points.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p[1]).toFixed(1); }).join(''),
                fill: 'none', stroke: BLUE, 'stroke-width': 2, 'stroke-linejoin': 'round'
            }));
            var guide = root.appendChild(svg('line', { y1: top, y2: H - bottom, stroke: '#9ca3af', visibility: 'hidden' }));
            var dot = root.appendChild(svg('circle', { r: 5, fill: BLUE, stroke: '#fff', 'stroke-width': 2, visibility: 'hidden' }));
            var tip = el('div', 'absolute bg-white border rounded shadow px-2 py-1 text-sm text-gray-700 pointer-events-none whitespace-nowrap hidden');
            root.addEventListener('pointermove', function (e) {
                var px = e.clientX - root.getBoundingClientRect().left;
                var i = Math.max(0, Math.min(points.length - 1, Math.round((px - left) / (W - left - right) * (points.length - 1))));
                guide.setAttribute('x1', x(i)); guide.setAttribute('x2', x(i)); guide.setAttribute('visibility', 'visible');
                dot.setAttribute('cx', x(i)); dot.setAttribute('cy', y(points[i][1])); dot.setAttribute('visibility', 'visible');
                tip.textContent = show(points[i][0]) + ': ' + points[i][1].toLocaleString();
                tip.classList.remove('hidden');
                tip.style.top = '0';
                tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) + 'px';
            });
            root.addEventListener('pointerleave', function () {
                guide.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); tip.classList.add('hidden');
            });
            box.replaceChildren(root, tip);
        }
        render();
        window.addEventListener('resize', render);
    }

    // ---- Recent visits ----
    function ago(t) {
        var min = Math.max(0, Math.round((Date.now() - t) / 6e4));
        var f = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
        if (min < 1) return 'just now';
        if (min < 60) return f.format(-min, 'minute');
        if (min < 1440) return f.format(-Math.round(min / 60), 'hour');
        return f.format(-Math.round(min / 1440), 'day');
    }
    function drawRecent(rows) {
        rows.slice(-10).reverse().forEach(function (v) {
            var li = $('recent').appendChild(el('li', 'flex justify-between py-2 border-b text-sm text-gray-700'));
            li.appendChild(el('span', 'pr-4', label(v)));
            li.appendChild(el('span', 'text-gray-600 text-right flex-shrink-0', ago(v.t) + ' · ' + v.os));
        });
    }

    // ---- Start ----
    if (!window.VISITORS_DB) return message('Visitor tracking is not set up yet.');
    // Let this visit be saved first so that it is included, but don't wait forever.
    var me = await Promise.race([window.visitorReady, new Promise(function (r) { setTimeout(r, 6000, null); })]);
    $('you').textContent = me ? label(me) : 'Unknown';
    var all;
    try {
        var res = await fetch(window.VISITORS_DB + '/visits.json?orderBy=%22$key%22&limitToLast=' + MAX_ROWS);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        all = Object.values(await res.json() || {}).sort(function (a, b) { return a.t - b.t; });
    } catch (e) {
        console.error('Could not load visits:', e);
        return message('The visitor data could not be loaded. Please try again later.');
    }
    if (!all.length) return message('No visits recorded yet.');
    // Each page has its own record. Only the first one of the day counts as a visit.
    var rows = all.filter(function (v) { return v.visit !== false; });
    if (!rows.length) rows = all;

    message(all.length === MAX_ROWS ? 'Showing the latest ' + MAX_ROWS.toLocaleString() + ' records.' : '');
    $('unique').textContent = rows.filter(function (v) { return v.first; }).length.toLocaleString();
    $('visits').textContent = rows.length.toLocaleString();
    var countries = tally(rows, function (v) { return country(v.cc); });
    $('country-count').textContent = countries.length;
    drawMap(rows, me);
    drawBars($('countries'), countries, 10);
    drawBars($('pages'), tally(all.filter(function (v) { return v.page; }), function (v) { return pageName(v.page); }), 10);
    drawBars($('systems'), tally(rows, function (v) { return v.os; }), 8);
    drawChart(rows);
    drawRecent(rows);
})();
