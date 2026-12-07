/**
 * Loading page da página inicial (decisões P-018, P-019 e P-020). Duas versões (data-variant no elemento):
 *
 * Versão 2 (por defeito): fundo primary/900 com o logótipo WOW enorme em contorno; surge um preenchimento com opacidade;
 * o "O" enche de 0 a 100 % num varrimento circular, estilo velocímetro; no fim o "O" faz "clique" para dentro, a partir do centro (encolhe e solta) e a página sobe. Motion total de 1,5 s.
 * Versão 1 (?loading=1): logótipo pequeno; o pulso em ondas do "O" é em CSS, 0,9 s, e depois a loading sobe em 0,6 s.
 *
 * Expõe window.wowReady (Promise): resolve quando a saída está a meio, para o hero começar as animações de entrada.
 * Se a página demorar a carregar, o logótipo espera parado, mas nunca mais de 2,5 s.
 *
 * Só aparece 1x por sessão do browser: a decisão é tomada no <head> (functions.php), que só põe a classe wow-loading na primeira visita
 * (sessionStorage 'wowPreloaded'). Nas seguintes a classe não existe, o preloader fica escondido e o hero arranca logo.
 */
( function () {
	'use strict';

	var root = document.documentElement;
	var el = document.querySelector( '.wow-preloader' );
	var started = Date.now();
	var resolveReady;

	window.wowReady = new Promise( function ( resolve ) {
		resolveReady = resolve;
	} );

	function unlock() {
		root.classList.remove( 'wow-loading' );
		if ( window.wowLenis && typeof window.wowLenis.start === 'function' ) {
			window.wowLenis.start();
		}
		if ( el && el.parentNode ) {
			el.parentNode.removeChild( el );
		}
	}

	if ( ! el || ! root.classList.contains( 'wow-loading' ) ) {
		resolveReady();
		return;
	}

	var gsap = window.gsap;
	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var variant = el.getAttribute( 'data-variant' ) === '1' ? 1 : 2;

	if ( window.wowLenis && typeof window.wowLenis.stop === 'function' ) {
		window.wowLenis.stop();
	}

	// Chama fn quando a página carregou (no máximo 2,5 s depois do início).
	function whenLoaded( fn ) {
		var done = false;
		function run() {
			if ( ! done ) {
				done = true;
				fn();
			}
		}
		if ( document.readyState === 'complete' ) {
			run();
		} else {
			window.addEventListener( 'load', run );
			window.setTimeout( run, Math.max( 0, 2500 - ( Date.now() - started ) ) );
		}
	}

	// Saída: a loading sobe e revela a página.
	function rise( duration ) {
		if ( ! gsap ) {
			resolveReady();
			unlock();
			return;
		}
		var tl = gsap.timeline( { onComplete: unlock } );
		if ( reduceMotion ) {
			tl.to( el, { autoAlpha: 0, duration: 0.3, ease: 'none' } );
			tl.call( resolveReady, null, 0.15 );
		} else {
			tl.to( el, { yPercent: -100, duration: duration, ease: 'power4.inOut' } );
			tl.call( resolveReady, null, duration * 0.4 ); // o hero começa quando o loading já vai a meio
		}
	}

	if ( variant === 1 ) {
		// O pulso é CSS (0,9 s); depois sobe em 0,6 s.
		whenLoaded( function () {
			window.setTimeout( function () {
				rise( 0.6 );
			}, Math.max( 0, 900 - ( Date.now() - started ) ) );
		} );
		return;
	}

	// Versão 2.
	var shape = el.querySelectorAll( '.wow-preloader__shape path' );
	var oBase = el.querySelector( '.wow-preloader__o-base' );
	var oGroup = el.querySelector( '.wow-preloader__o' );
	var clip = el.querySelector( '.wow-preloader__clip' );

	// Varrimento circular do "O", estilo velocímetro: o preenchimento avança no sentido dos ponteiros do relógio, de 0 a 100 %.
	var lines = el.querySelectorAll( '.wow-preloader__line' );
	var CX = 425.6; // centro do "O" no viewBox do logótipo (851 x 206)
	var CY = 103;
	var R = 400; // maior do que o "O", para o recorte cobrir o anel todo
	var START = 180; // graus a partir das 12 h: começa em baixo (6 h), onde está o entalhe do "O"
	var FULL = 'M-600 -600H1500V800H-600Z';

	function wedge( progress ) {
		if ( progress <= 0 ) {
			return 'M0 0';
		}
		if ( progress >= 1 ) {
			return FULL;
		}
		var sweep = 360 * progress;
		function point( deg ) {
			var rad = ( deg * Math.PI ) / 180;
			return ( CX + R * Math.sin( rad ) ).toFixed(2) + ' ' + ( CY - R * Math.cos( rad ) ).toFixed(2);
		}
		return 'M' + CX + ' ' + CY + 'L' + point( START ) + 'A' + R + ' ' + R + ' 0 ' + ( sweep > 180 ? 1 : 0 ) + ' 1 ' + point( START + sweep ) + 'Z';
	}

	if ( ! gsap || reduceMotion || ! clip ) {
		// Sem animação: mostra o "O" cheio um instante e sai.
		if ( clip ) {
			clip.setAttribute( 'd', FULL );
		}
		Array.prototype.forEach.call( lines, function ( line ) {
			line.style.opacity = '1';
		} );
		whenLoaded( function () {
			window.setTimeout( function () {
				rise( 0.3 );
			}, 500 );
		} );
		return;
	}

	var FILL_OPACITY = 0.5; // preenchimento das letras (primary/800), com opacidade

	// Estado inicial: contorno visível, "O" vazio (progresso 0).
	var gauge = { p: 0 };
	clip.setAttribute( 'd', wedge( 0 ) );

	var build = gsap.timeline( {
		defaults: { ease: 'none' },
		onComplete: function () {
			whenLoaded( function () {
				rise( 0.45 );
			} );
		},
	} );

	build
		// 0 a 0,6 s: o texto "DIGITAL EXPERIENCES" entra linha a linha, com fade-in-up e blur
		.fromTo(
			lines,
			{ opacity: 0, y: 16, filter: 'blur(5px)' },
			{ opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out', stagger: 0.1, clearProps: 'filter,transform' },
			0
		)
		// 0 a 0,25 s: aparece o preenchimento (primary/800) com opacidade
		.to( [ shape, oBase ], { fillOpacity: FILL_OPACITY, duration: 0.25 }, 0 )
		// 0,15 a 0,85 s: o "O" enche de 0 a 100 % num varrimento circular (velocímetro)
		.to(
			gauge,
			{
				p: 1,
				duration: 0.7,
				ease: 'power2.inOut',
				onUpdate: function () {
					clip.setAttribute( 'd', wedge( gauge.p ) );
				},
			},
			0.15
		)
		// 0,85 a 1,05 s: "clique" para dentro, a partir do centro do "O" (encolhe e solta)
		.to( oGroup, { scale: 0.88, svgOrigin: CX + ' ' + CY, duration: 0.09, ease: 'power2.in' }, 0.85 )
		.to( oGroup, { scale: 1, svgOrigin: CX + ' ' + CY, duration: 0.11, ease: 'back.out(3)' }, 0.94 );
	// 1,05 a 1,5 s: a página sobe (rise(0.45), quando a página já carregou)
} )();
