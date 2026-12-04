/**
 * Secção 12 (footer-end), decisão P-064. Quando a secção chega ao ecrã (rodapé: a 90 %):
 *  - "WOW" e "DIGITAL" abrem por recorte de cima para baixo (1 s, power4.inOut), um depois do outro;
 *  - a frase e as ligações entram a subir com fade.
 * Corre uma vez. Sem GSAP, sem IntersectionObserver ou com "reduzir movimento" fica tudo visível (as regras de visibility são em CSS).
 */
( function () {
	'use strict';

	var section = document.querySelector( '.wow-footer-end' );
	if ( ! section ) {
		return;
	}

	var gsap = window.gsap;
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( ! gsap || ! ( 'IntersectionObserver' in window ) || reduce ) {
		document.documentElement.classList.add( 'wow-no-reveal' );
		return;
	}

	var lines = section.querySelectorAll( '.wow-footer-end__line' );
	var items = section.querySelectorAll( '.wow-footer-end__item' );

	function show() {
		var DELAY = 0.2; // s depois de chegar ao ecrã
		gsap.set( lines, { visibility: 'visible' } );
		gsap.fromTo( lines, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', stagger: 0.2, delay: DELAY, clearProps: 'clipPath' } );

		gsap.set( items, { visibility: 'visible' } );
		gsap.fromTo( items, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1, delay: DELAY + 0.7, clearProps: 'opacity,transform' } );
	}

	try {
		var io = new IntersectionObserver(
			function ( entries ) {
				if ( entries[ 0 ].isIntersecting ) {
					io.disconnect();
					show();
				}
			},
			{ rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
		);
		io.observe( section );
	} catch ( e ) {
		document.documentElement.classList.add( 'wow-no-reveal' );
	}
} )();
