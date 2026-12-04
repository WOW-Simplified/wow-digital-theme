/**
 * Entrada "blur reveal" das secções, linha a linha (decisão P-028): o mesmo efeito do hero (P-016) e de neutomni.com.
 *
 * Cada elemento .wow-reveal (dentro de um grupo .wow-reveal-group) é dividido em linhas (SplitText); quando o próprio elemento chega a 85 % do
 * ecrã, as linhas entram (opacidade 0, 16 px abaixo, blur 10 px, 0,7 s, escada de 0,14 s: o ritmo do hero), com um atraso de 0,4 s depois
 * de o elemento chegar ao ecrã. Elementos lado a lado (mesma altura) entram com mais 0,35 s de intervalo. Corre uma vez. Com "reduzir movimento" ou sem GSAP/SplitText os textos ficam visíveis.
 */
( function () {
	'use strict';

	var root = document.documentElement;
	var groups = document.querySelectorAll( '.wow-reveal-group' );
	if ( ! groups.length ) {
		return;
	}

	function showAll() {
		root.classList.add( 'wow-no-reveal' );
	}

	var gsap = window.gsap;
	var ScrollTrigger = window.ScrollTrigger;
	var SplitText = window.SplitText;
	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	if ( ! gsap || ! ScrollTrigger || ! SplitText || reduceMotion ) {
		showAll();
		return;
	}

	try {
		gsap.registerPlugin( ScrollTrigger, SplitText );

		var START_DELAY = 0.4; // s de espera depois de o elemento chegar ao ecrã
		var SIDE_DELAY = 0.35; // s entre elementos lado a lado (mesma altura), ex.: as duas colunas de texto

		Array.prototype.forEach.call( groups, function ( group ) {
			var items = group.querySelectorAll( '.wow-reveal' );
			Array.prototype.forEach.call( items, function ( el, index ) {
				var previous = index > 0 ? items[ index - 1 ] : null;
				SplitText.create( el, {
					type: 'lines',
					linesClass: 'wow-line',
					autoSplit: true, // volta a dividir quando a largura ou as fontes mudam
					onSplit: function ( self ) {
						el.style.visibility = 'visible';
						// Lado a lado com o elemento anterior (mesma altura): espera um pouco por ele.
						var side = previous && Math.abs( el.getBoundingClientRect().top - previous.getBoundingClientRect().top ) < 40;
						return gsap.fromTo(
							self.lines,
							{ opacity: 0, y: 16, filter: 'blur(5px)' },
							{
								opacity: 1,
								y: 0,
								filter: 'blur(0px)',
								duration: 0.7,
								ease: 'power2.out',
								stagger: 0.14,
								delay: START_DELAY + ( side ? SIDE_DELAY : 0 ),
								clearProps: 'filter,transform',
								scrollTrigger: {
									trigger: el, // o próprio elemento: o título começava fora do ecrã quando a secção (com 160 de padding) chegava aos 85 %
									start: el.classList.contains( 'wow-reveal--early' ) ? 'top 98%' : 'top 85%',
									once: true,
								},
							}
						);
					},
				} );
			} );
		} );
	} catch ( e ) {
		showAll();
	}
} )();
