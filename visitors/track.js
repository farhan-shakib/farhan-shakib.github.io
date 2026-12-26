// Visitor tracking: saves one anonymous record per page, per browser, per day.
// Loaded on every page. Setup steps are in SETUP.md.

// Paste your Realtime Database URL here, with no slash at the end.
window.VISITORS_DB = 'https://farhan-shakib-github-io-default-rtdb.asia-southeast1.firebasedatabase.app';

// Only count visits on the live site, not on localhost or forks.
window.VISITORS_HOST = 'farhan-shakib.github.io';

// Resolves to this browser's own { city, cc, lat, lng }, or null.
window.visitorReady = (async function () {
    'use strict';
    var KEY = 'site-visit';

    if (!window.VISITORS_DB || location.hostname !== window.VISITORS_HOST || navigator.webdriver) return null;

    var saved;
    try {
        saved = JSON.parse(localStorage.getItem(KEY));
        localStorage.setItem(KEY + '-test', '1');
        localStorage.removeItem(KEY + '-test');
    } catch (e) {
        return null; // No storage: we could not tell repeat views apart, so don't count.
    }

    var d = new Date();
    var today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    var sameDay = !!saved && saved.day === today;
    var pages = (sameDay && saved.pages) || [];
    // "/publications.html" and "/publications" are the same page; so are "/x/" and "/x/index.html".
    var page = (location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/').slice(0, 100);
    if (pages.indexOf(page) !== -1) return saved.place;

    function getOS() {
        var ua = navigator.userAgent;
        if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
        if (/Android/.test(ua)) return 'Android';
        if (/Mac OS X/.test(ua)) return navigator.maxTouchPoints > 1 ? 'iOS' : 'macOS'; // iPads say "Mac"
        if (/Windows/.test(ua)) return 'Windows';
        if (/CrOS/.test(ua)) return 'ChromeOS';
        if (/Linux/.test(ua)) return 'Linux';
        return 'Other';
    }

    // The IP address is used by these services for the lookup. It is never saved.
    async function locate() {
        var services = ['https://ipwho.is/', 'https://ipapi.co/json/'];
        for (var i = 0; i < services.length; i++) {
            try {
                var g = await (await fetch(services[i])).json();
                var place = {
                    city: String(g.city || '').slice(0, 80),
                    cc: g.country_code,
                    lat: Math.round(g.latitude * 10) / 10, // 1 decimal is about 11 km
                    lng: Math.round(g.longitude * 10) / 10
                };
                if (/^[A-Z]{2}$/.test(place.cc) && isFinite(place.lat) && isFinite(place.lng)) return place;
            } catch (e) { /* try the next service */ }
        }
        return null;
    }

    try {
        var place = sameDay ? saved.place : await locate();
        if (!place) return null;
        var res = await fetch(window.VISITORS_DB + '/visits.json', {
            method: 'POST',
            keepalive: true,
            body: JSON.stringify({
                city: place.city, cc: place.cc, lat: place.lat, lng: place.lng,
                os: getOS(),
                page: page,
                visit: !sameDay,           // first page opened today by this browser
                first: !saved,             // first visit ever from this browser
                t: { '.sv': 'timestamp' }  // Firebase's clock, not the visitor's
            })
        });
        if (res.ok) localStorage.setItem(KEY, JSON.stringify({ day: today, place: place, pages: pages.concat(page) }));
        return place;
    } catch (e) {
        return null;
    }
})();
