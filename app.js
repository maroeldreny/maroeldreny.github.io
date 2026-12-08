// Maro Eldreny static site — countdown + order form
(function () {
    'use strict';

    var WA_MAIN = 'https://wa.me/201038087724';

    function waLink(msg) {
        return WA_MAIN + '?text=' + encodeURIComponent(msg);
    }

    // Order form
    var form = document.getElementById('maro-order-form');
    if (form) {
        var nameInput = document.getElementById('maro-f-name');
        var qtyInput = document.getElementById('maro-f-qty');
        var notesInput = document.getElementById('maro-f-notes');
        var sendBtn = document.getElementById('maro-f-send');
        var choices = form.querySelectorAll('.maro-choice');
        var service = choices.length ? choices[0].getAttribute('data-value') : '';

        choices.forEach(function (chip) {
            chip.addEventListener('click', function () {
                choices.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
                chip.setAttribute('aria-pressed', 'true');
                service = chip.getAttribute('data-value');
                update();
            });
        });

        function update() {
            var lines = [
                'أهلًا مطابع مارو الدريني 👋',
                'أنا: ' + (nameInput.value.trim() || '...'),
                'الخدمة المطلوبة: ' + service,
                'الكمية: ' + (qtyInput.value.trim() || '...'),
            ];
            var notes = notesInput.value.trim();
            if (notes) lines.push('تفاصيل إضافية: ' + notes);
            lines.push('هبعت ملف التصميم هنا في الشات. مستني السعر ومعاد التسليم.');
            sendBtn.setAttribute('href', waLink(lines.join('\n')));
        }

        [nameInput, qtyInput, notesInput].forEach(function (el) {
            el.addEventListener('input', update);
        });
        update();
    }

    // ===== Animations: page transitions + scroll reveal =====
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var shell = document.querySelector('.maro-shell');

    // Smooth transition between pages when tapping the bottom tab bar.
    // Internal pages only — wa.me / tel: links are left untouched.
    if (shell && !reducedMotion) {
        document.querySelectorAll('.maro-tabbar a.maro-tab').forEach(function (tab) {
            var href = tab.getAttribute('href') || '';
            if (!/\.html($|[?#])/.test(href)) return;
            tab.addEventListener('click', function (e) {
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                if (tab.getAttribute('aria-current') === 'page') { e.preventDefault(); return; }
                e.preventDefault();
                shell.classList.add('maro-page-exit');
                setTimeout(function () { window.location.href = href; }, 180);
            });
        });
        // If the browser restores this page from the back/forward cache,
        // undo the exit state so the page is visible again.
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) shell.classList.remove('maro-page-exit');
        });
    }

    // Scroll-reveal: cards, offers, steps, reviews and section titles
    // fade/rise in as they enter the viewport, with a light stagger.
    if (!reducedMotion && 'IntersectionObserver' in window) {
        var revealSelectors = [
            '.file-group-label',
            '.file-group-heading',
            '.maro-bf',
            '.maro-offer',
            '.maro-service',
            '.maro-heritage',
            '.maro-steps',
            '.maro-step',
            '.maro-rating-summary',
            '.maro-review',
            '.maro-partners',
            '.maro-branch',
            '.maro-form',
            '.maro-contact',
            '.file-callout',
            '.file-caption',
            '.file-closing'
        ];
        var revealEls = [];
        revealSelectors.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) {
                // the first section's main title already has its own entrance animation
                if (el.matches('.file-group:first-of-type .file-group-heading')) return;
                if (revealEls.indexOf(el) === -1) revealEls.push(el);
            });
        });
        if (revealEls.length) {
            document.documentElement.classList.add('maro-anim');
            revealEls.forEach(function (el) { el.setAttribute('data-maro-reveal', ''); });
            var observer = new IntersectionObserver(function (entries) {
                var batch = entries.filter(function (en) { return en.isIntersecting; });
                if (!batch.length) return;
                batch.sort(function (a, b) {
                    var ra = a.target.getBoundingClientRect();
                    var rb = b.target.getBoundingClientRect();
                    return (ra.top - rb.top) || (ra.left - rb.left);
                });
                batch.forEach(function (entry, i) {
                    entry.target.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
                    entry.target.classList.add('maro-revealed');
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
            revealEls.forEach(function (el) { observer.observe(el); });
        }
    }
})();

// Shop chat widget, isolated from existing page styles.
(function(){var frame=document.createElement('iframe');frame.title='مساعد مطابع الدريني';frame.src='/1-maro-chat.html?v=1';frame.setAttribute('data-clarity-mask','true');frame.setAttribute('allow','clipboard-write');frame.style.cssText='position:fixed;right:0;bottom:90px;width:110px;height:110px;border:0;background:transparent;z-index:9999;color-scheme:normal';document.body.appendChild(frame);function size(open){var mobile=innerWidth<=650;frame.style.bottom=open?(mobile?'76px':'12px'):(mobile?'88px':'76px');frame.style.width=open?(mobile?'100vw':'min(620px,100vw)'):'110px';frame.style.height=open?(mobile?'calc(100dvh - 82px)':'min(730px,calc(100dvh - 24px))'):'110px';}var opened=false;addEventListener('message',function(e){if(e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.type!=='maro-chat-size')return;opened=!!e.data.open;size(opened);});addEventListener('resize',function(){size(opened)});size(false);})();


// Send the host page path with every chat message so the log shows where the customer came from.
(function(){
function hook(w){try{if(!w||w.__maroPageHook)return;var of=w.fetch;if(!of)return;w.__maroPageHook=1;w.fetch=function(u,init){try{if(init&&typeof init.body==='string'&&String(u).indexOf('/api/chat')>-1){var j=JSON.parse(init.body);j.page=location.pathname;var n={},k;for(k in init){n[k]=init[k]}n.body=JSON.stringify(j);init=n}}catch(e){}return of.call(this,u,init)};}catch(e){}}
function find(){var fr=document.querySelectorAll('iframe');for(var i=0;i<fr.length;i++){var f=fr[i];if(String(f.src).indexOf('1-maro-chat.html')<0)continue;(function(f){function go(){try{hook(f.contentWindow)}catch(e){}}f.addEventListener('load',go);go();var n=0,iv=setInterval(function(){go();if(++n>40)clearInterval(iv)},250)})(f)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',find);else find();
})();
