/**
 * Cabeçalho slim: na página inicial fica escondido no topo (o menu grande faz parte do hero),
 * aparece ao fazer scroll para cima e esconde-se ao fazer scroll para baixo. Nas outras páginas fica sempre visível.
 */
( function () {
	'use strict';

	var header = document.querySelector( '.wow-header' );
	var hero = document.querySelector( '.wow-hero' );
	if ( ! header || ! hero || ! document.body.classList.contains( 'has-wow-hero' ) ) {
		return;
	}

	var DELTA = 2; // px de scroll para contar como mudança de direção
	var lastY = window.scrollY;

	function setVisible( visible ) {
		header.classList.toggle( 'is-visible', visible );
		if ( visible ) {
			header.removeAttribute( 'inert' );
		} else {
			header.setAttribute( 'inert', '' );
		}
	}

	// O menu grande termina de sair a cerca de 45% da zona de scroll do hero (ver hero.js).
	function threshold() {
		var stage = hero.querySelector( '.wow-hero__stage' );
		if ( stage && window.getComputedStyle( stage ).position !== 'sticky' ) {
			// Sem cena fixa (tablet): o menu grande sai com a página; o slim só aparece depois de ele sair.
			var top = hero.querySelector( '.wow-hero__top' );
			return top ? top.offsetHeight : 0;
		}
		return Math.max( 0, 0.45 * ( hero.offsetHeight - window.innerHeight ) );
	}

	var cached = -1;
	window.addEventListener( 'resize', function () {
		cached = -1;
	} );

	function update( y ) {
		if ( cached < 0 ) {
			cached = threshold();
		}
		if ( y < cached ) {
			setVisible( false );
		} else if ( y < lastY - DELTA ) {
			setVisible( true );
		} else if ( y > lastY + DELTA ) {
			setVisible( false );
		}
		lastY = y;
	}

	setVisible( false );

	if ( window.wowLenis && typeof window.wowLenis.on === 'function' ) {
		window.wowLenis.on( 'scroll', function ( lenis ) {
			update( lenis.scroll );
		} );
	} else {
		window.addEventListener(
			'scroll',
			function () {
				update( window.scrollY );
			},
			{ passive: true }
		);
	}
} )();
