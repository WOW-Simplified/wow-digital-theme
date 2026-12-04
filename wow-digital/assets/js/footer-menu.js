/**
 * Secção 11 (footer-menu), decisão P-062. Quando a secção chega ao ecrã (rodapé: a 90 %):
 *  - o logótipo abre por recorte de cima para baixo (1 s, power4.inOut, a curva das outras secções);
 *  - os botões entram a subir com fade;
 *  - as etiquetas, ligações e linhas da morada entram por escada (opacidade, 16 px, blur de 5 px: o ritmo do blur reveal), coluna a coluna.
 * Corre uma vez. Sem GSAP, sem IntersectionObserver ou com "reduzir movimento" fica tudo visível (as regras de visibility são em CSS).
 */
( function () {
	'use strict';

	var section = document.querySelector( '.wow-footer-menu' );
	if ( ! section ) {
		return;
	}

	var gsap = window.gsap;
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( ! gsap || ! ( 'IntersectionObserver' in window ) || reduce ) {
		document.documentElement.classList.add( 'wow-no-reveal' );
		return;
	}

	var logo = section.querySelector( '.wow-footer-menu__logo' );
	var cta = section.querySelector( '.wow-footer-menu__cta' );
	var groups = Array.prototype.slice.call( section.querySelectorAll( '.wow-footer-menu__group' ) );

	function show() {
		var DELAY = 0.4; // s depois de chegar ao ecrã
		gsap.set( logo, { visibility: 'visible' } );
		gsap.fromTo( logo, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: DELAY, clearProps: 'clipPath' } );

		gsap.set( cta, { visibility: 'visible' } );
		gsap.fromTo( cta, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: DELAY + 0.1, clearProps: 'opacity,transform' } );

		// Uma escada por grupo (as colunas arrancam com 0,14 s de diferença); dentro do grupo, 0,08 s entre linhas.
		groups.forEach( function ( group, g ) {
			var items = group.querySelectorAll( '.wow-footer-menu__item' );
			gsap.set( items, { visibility: 'visible' } );
			gsap.fromTo(
				items,
				{ opacity: 0, y: 16, filter: 'blur(5px)' },
				{ opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out', stagger: 0.08, delay: DELAY + g * 0.14, clearProps: 'opacity,filter,transform' }
			);
		} );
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
