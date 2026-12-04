/**
 * Scroll suave (Lenis) ligado ao GSAP ScrollTrigger. Corre em todo o site (decisão P-003).
 *
 * - Valores do site de inspiração: lerp 0,07 em ecrãs grandes e 0,3 em ecrãs pequenos.
 * - Com "reduzir movimento" ativo no sistema, o scroll suave não arranca (scroll nativo).
 * - Expõe window.wowLenis para as secções poderem usar scrollTo, stop e start.
 */
( function () {
	'use strict';

	if ( typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined' ) {
		return;
	}
	window.gsap.registerPlugin( window.ScrollTrigger );

	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( reduceMotion || typeof window.Lenis === 'undefined' ) {
		return;
	}

	var LERP_DESKTOP = 0.07;
	var LERP_SMALL = 0.3;
	var SMALL_BREAKPOINT = 1024; // mobile do design system: abaixo de 1024

	var lenis = new window.Lenis( {
		lerp: window.innerWidth < SMALL_BREAKPOINT ? LERP_SMALL : LERP_DESKTOP,
	} );
	window.wowLenis = lenis;

	lenis.on( 'scroll', window.ScrollTrigger.update );
	window.gsap.ticker.add( function ( time ) {
		lenis.raf( time * 1000 );
	} );
	window.gsap.ticker.lagSmoothing( 0 );

	// Ligações de âncora (#secao) passam pelo Lenis.
	document.addEventListener( 'click', function ( event ) {
		var link = event.target.closest ? event.target.closest( 'a[href^="#"]' ) : null;
		if ( ! link ) {
			return;
		}
		var hash = link.getAttribute( 'href' );
		if ( ! hash || hash === '#' ) {
			return;
		}
		var target = document.getElementById( hash.slice( 1 ) );
		if ( ! target ) {
			return;
		}
		event.preventDefault();
		lenis.scrollTo( target );
	} );
} )();
