/**
 * Secção 6 (full-solution), entrada das imagens (P-048): cada quadrado abre por recorte de cima para baixo (1 s, power4.inOut, como nas
 * secções 3, 5 e 7) quando chega a 85 % do ecrã, com 0,4 s de espera. Corre uma vez. O sticky continua em CSS; aqui só se anima o recorte.
 * Sem GSAP, sem IntersectionObserver ou com "reduzir movimento" ficam visíveis (a visibility escondida é só em CSS).
 */
( function () {
	'use strict';

	var images = document.querySelectorAll( '.wow-solution__image' );
	var gsap = window.gsap;
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( ! images.length ) {
		return;
	}
	if ( ! gsap || ! ( 'IntersectionObserver' in window ) || reduce ) {
		document.documentElement.classList.add( 'wow-no-reveal' );
		return;
	}
	try {
		var io = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( entry ) {
					if ( ! entry.isIntersecting ) {
						return;
					}
					io.unobserve( entry.target );
					var el = entry.target;
					el.style.visibility = 'visible';
					gsap.fromTo( el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: 0.4, clearProps: 'clipPath' } );
				} );
			},
			{ rootMargin: '0px 0px -15% 0px', threshold: 0.1 }
		);
		Array.prototype.forEach.call( images, function ( image ) {
			io.observe( image );
		} );
	} catch ( e ) {
		Array.prototype.forEach.call( images, function ( image ) {
			image.style.visibility = 'visible';
		} );
	}
} )();
