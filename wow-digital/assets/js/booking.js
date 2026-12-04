/**
 * Secção 7 (booking-system), decisão P-041. Os textos usam o blur reveal do reveal.js; aqui entram a imagem e os botões.
 * Quando a imagem chega a 85 % do ecrã abre por recorte, de cima para baixo (1 s, power4.inOut, a curva da secção 5); os botões
 * entram à parte, a subir com fade, assim que estão perto de aparecer (0,1 s de espera). Corre uma vez. Sem GSAP, sem IntersectionObserver ou com "reduzir movimento" tudo fica visível
 * (as regras de visibility são em CSS).
 */
( function () {
	'use strict';

	var section = document.querySelector( '.wow-booking' );
	if ( ! section ) {
		return;
	}
	var image = section.querySelector( '.wow-booking__image' );
	var cta = section.querySelector( '.wow-booking__cta' );
	var gsap = window.gsap;
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( ! gsap || ! ( 'IntersectionObserver' in window ) || reduce ) {
		document.documentElement.classList.add( 'wow-no-reveal' );
		return;
	}
	try {
		var DELAY = 0.4; // s depois de chegar ao ecrã (P-030)
		var io = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( entry ) {
					if ( ! entry.isIntersecting ) {
						return;
					}
					io.unobserve( entry.target );
					var el = entry.target;
					el.style.visibility = 'visible';
					if ( el === image ) {
						gsap.fromTo( el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: DELAY, clearProps: 'clipPath' } );
					}
				} );
			},
			{ rootMargin: '0px 0px -15% 0px', threshold: 0.1 }
		);
		io.observe( image );
		// Os botões ficam no fim da coluna, muito abaixo do início da imagem: observam-se à parte e começam a entrar quando ainda
		// faltam 25 % do ecrã para chegarem, com pouca espera (P-049), para já estarem lá quando aparecem.
		var ioCta = new IntersectionObserver( function ( entries ) {
			if ( entries[ 0 ].isIntersecting ) {
				ioCta.disconnect();
				cta.style.visibility = 'visible';
				gsap.fromTo( cta, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.1, clearProps: 'opacity,transform' } );
			}
		}, { rootMargin: '0px 0px 25% 0px', threshold: 0 } );
		ioCta.observe( cta );
	} catch ( e ) {
		image.style.visibility = 'visible';
		cta.style.visibility = 'visible';
	}
} )();
