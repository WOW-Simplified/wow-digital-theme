/**
 * Sublinhado do hover das ligações só de texto (menu e botões de texto), decisão P-006.
 *
 * Duas linhas de 1 px sobrepostas, que crescem da esquerda para a direita e desfasadas (como "Underline link hover"
 * de neutomni.com). Ao entrar: a linha da cor do texto lidera (0,8 s) e a da marca segue 0,25 s depois (0,55 s).
 * Ao sair: seguem em frente e saem pela direita, a da marca lidera (0,8 s) e a do texto segue (0,55 s, atraso 0,25 s).
 *
 * O movimento é contínuo: cada linha é um intervalo [esquerda, direita] animado com xPercent + scaleX (origem à esquerda).
 * Ao sair, a borda esquerda avança até à borda direita atual, por isso não há saltos se o rato sair a meio da entrada
 * (a versão só em CSS trocava a origem da transformação e a linha saltava).
 * Os botões de bloco completo (.wow-btn--block, ex.: "Ask for a Demo" do cabeçalho) não têm sublinhado: o hover deles
 * é o preenchimento do bloco (CSS).
 * Sem GSAP ou com "reduzir movimento", o efeito passa a instantâneo ou fica o CSS de recurso.
 */
( function () {
	'use strict';

	var gsap = window.gsap;
	if ( ! gsap ) {
		return;
	}

	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var EASE = 'power4.out'; // = cubic-bezier(.165, .84, .44, 1) (easeOutQuart)

	// Atraso de cada linha (s): [duração, atraso] na entrada e na saída.
	var IN_TEXT = [ 0.8, 0 ];
	var IN_BRAND = [ 0.55, 0.25 ];
	var OUT_BRAND = [ 0.8, 0 ];
	var OUT_TEXT = [ 0.55, 0.25 ];

	function show( line, timing ) {
		gsap.to( line, {
			xPercent: 0,
			scaleX: 1,
			duration: reduceMotion ? 0 : timing[ 0 ],
			delay: reduceMotion ? 0 : timing[ 1 ],
			ease: EASE,
			overwrite: true,
		} );
	}

	function hide( line, timing ) {
		// Borda direita atual da linha (em frações da largura): a borda esquerda avança até lá.
		var right = gsap.getProperty( line, 'xPercent' ) / 100 + gsap.getProperty( line, 'scaleX' );
		gsap.to( line, {
			xPercent: right * 100,
			scaleX: 0,
			duration: reduceMotion ? 0 : timing[ 0 ],
			delay: reduceMotion ? 0 : timing[ 1 ],
			ease: EASE,
			overwrite: true,
			onComplete: function () {
				gsap.set( line, { xPercent: 0 } );
			},
		} );
	}

	function setup( link ) {
		var label = link.querySelector( '.wp-block-navigation-item__label, .wow-btn__label' );
		var host = label;
		if ( ! host || host.querySelector( '.wow-underline' ) ) {
			return;
		}

		var text = document.createElement( 'span' );
		var brand = document.createElement( 'span' );
		text.className = 'wow-underline wow-underline--text';
		brand.className = 'wow-underline wow-underline--brand';
		text.setAttribute( 'aria-hidden', 'true' );
		brand.setAttribute( 'aria-hidden', 'true' );
		host.appendChild( text );
		host.appendChild( brand );
		gsap.set( [ text, brand ], { scaleX: 0, xPercent: 0, transformOrigin: '0% 50%' } );

		function enter() {
			show( text, IN_TEXT );
			show( brand, IN_BRAND );
		}

		function leave() {
			hide( brand, OUT_BRAND );
			hide( text, OUT_TEXT );
		}

		link.addEventListener( 'pointerenter', function ( event ) {
			if ( event.pointerType === 'mouse' || event.pointerType === 'pen' ) {
				enter();
			}
		} );
		link.addEventListener( 'pointerleave', function ( event ) {
			if ( event.pointerType === 'mouse' || event.pointerType === 'pen' ) {
				leave();
			}
		} );
		link.addEventListener( 'focus', function () {
			if ( link.matches( ':focus-visible' ) ) {
				enter();
			}
		} );
		link.addEventListener( 'blur', leave );
	}

	document.querySelectorAll( '.wow-nav a.wp-block-navigation-item__content, .wow-btn--text:not(.wow-btn--block), .wow-footer__link' ).forEach( setup );

	// Desliga as linhas de recurso em CSS (só valem sem este script).
	document.documentElement.classList.add( 'wow-underline-js' );
} )();
