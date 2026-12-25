(function() {
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;
    burger.addEventListener('click', function() {
        var open = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.querySelectorAll('a').forEach(function(a) {
        a.addEventListener('click', function() {
            nav.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
})();

(function() {
    var PHONE = '5511916591346';
    var build = function(m) {
        return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(m);
    };
    document.querySelectorAll('[data-wa]').forEach(function(el) {
        el.setAttribute('href', build(el.dataset.wa));
    });
    document.querySelectorAll('a[href*="wa.me"]').forEach(function(el) {
        el.addEventListener('click', function() {
            if (typeof gtag === 'function') {
                gtag('event', 'whatsapp_click', {
                    event_category: 'conversao',
                    event_label: el.textContent.trim().slice(0, 60)
                });
            }
        });
    });
})();

(function() {
    var form = document.getElementById('lead-form');
    if (!form) return;
    var success = document.getElementById('form-success');
    var PHONE = '5511916591346';
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        var nome = form.nome.value.trim();
        var ano = form.ano.value;
        var disciplina = form.disciplina.value;
        var modalidade = form.modalidade.value;
        if (!nome || !ano || !disciplina || !modalidade) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        var mensagem =
            'Olá! Conheci o Lúmion pelo site e gostaria de mais informações.\n\n' +
            'Nome: ' + nome + '\n' +
            'Ano escolar: ' + ano + '\n' +
            'Disciplina: ' + disciplina + '\n' +
            'Modalidade: ' + modalidade + '\n';
        if (typeof gtag === 'function') {
            gtag('event', 'form_submit', { event_category: 'conversao' });
        }
        window.open(
            'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(mensagem),
            '_blank', 'noopener'
        );
        success.classList.add('show');
        form.reset();
        setTimeout(function() { success.classList.remove('show'); }, 9000);
    });
})();

(function() {
    var input = document.getElementById('ex-search');
    if (!input) return;

    var cards = Array.prototype.slice.call(document.querySelectorAll('.ex-card'));
    var groups = Array.prototype.slice.call(document.querySelectorAll('.ex-group'));
    var empty = document.getElementById('ex-empty');

    input.addEventListener('input', function() {
        var q = input.value.trim().toLowerCase();
        cards.forEach(function(c) {
            var t = c.dataset.title || '';
            c.style.display = (!q || t.indexOf(q) !== -1) ? '' : 'none';
        });
        groups.forEach(function(g) {
            var visible = Array.prototype.filter.call(
                g.querySelectorAll('.ex-card'),
                function(c) { return c.style.display !== 'none'; }
            ).length;
            g.style.display = visible > 0 ? '' : 'none';
        });
        var any = cards.some(function(c) { return c.style.display !== 'none'; });
        if (empty) empty.hidden = any || !q;
    });
})();
