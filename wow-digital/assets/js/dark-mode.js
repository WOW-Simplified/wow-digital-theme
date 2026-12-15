/* Seletor flutuante Claro / Escuro (versão de teste, P-083). Guarda a escolha no localStorage. */
(function () {
	'use strict';
	var root = document.documentElement;

	function current() {
		return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
	}

	function apply(mode) {
		if (mode === 'dark') {
			root.setAttribute('data-theme', 'dark');
		} else {
			root.removeAttribute('data-theme');
		}
		try { localStorage.setItem('wowTheme', mode); } catch (e) { /* sem armazenamento */ }
		var buttons = document.querySelectorAll('.wow-theme-switch button');
		for (var i = 0; i < buttons.length; i++) {
			buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-mode') === mode ? 'true' : 'false');
		}
	}

	var box = document.createElement('div');
	box.className = 'wow-theme-switch';
	box.setAttribute('role', 'group');
	box.setAttribute('aria-label', 'Aspeto do site');
	box.innerHTML = '<button type="button" data-mode="light" aria-label="Light" title="Light"><span class="wow-theme-switch__icon" aria-hidden="true"></span></button><button type="button" data-mode="dark" aria-label="Dark" title="Dark"><span class="wow-theme-switch__icon" aria-hidden="true"></span></button>';
	box.addEventListener('click', function (e) {
		var b = e.target.closest('button[data-mode]');
		if (b) { apply(b.getAttribute('data-mode')); }
	});
	document.body.appendChild(box);
	apply(current());
})();
