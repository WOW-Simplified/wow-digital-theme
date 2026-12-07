/**
 * Secção 3 (general), movimento de hover no desktop (decisão P-025).
 *
 * Dois blocos lado a lado. Ao passar o rato (ou ao focar a ligação "Know More") num bloco, ele alarga (de 928 para 1662 a 1920) e o outro
 * fica numa faixa de 194 px, cortado (o conteúdo não é espremido); o fundo do bloco aberto passa a secondary/300 e a imagem
 * ocupa o espaço novo. Ao sair, os dois voltam a metade. Ao passar de um bloco aberto para o outro, o aberto fecha primeiro (0,4 s,
 * a acelerar) e só depois o novo ganha fundo e abre (0,8 s), sem sobreposição e sem pausa no repouso. A largura vem de --p no CSS (-1 a 1), animada com GSAP.
 * Só em ecrãs de desktop (>= 1536) com rato. Em tablet e mobile os blocos estão empilhados, sem este movimento.
 */
( function () {
	'use strict';

	var row = document.querySelector( '.wow-general__row' );
	var gsap = window.gsap;
	if ( ! row || ! gsap ) {
		return;
	}

	var blocks = Array.prototype.slice.call( row.querySelectorAll( '.wow-general__block' ) );
	if ( blocks.length !== 2 ) {
		return;
	}

	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var DURATION = 0.8;
	var CLOSE_DURATION = 0.4; // fecho completo do bloco aberto (proporcional ao que está aberto); a velocidade final iguala a de arranque da abertura
	var EASE = 'power4.out'; // ~ cubic-bezier(.165, .84, .44, 1), igual ao resto do site

	gsap.matchMedia().add( '(min-width: 1536px) and (hover: hover) and (pointer: fine)', function () {
		var current = -1;
		var timeline = null;

		function stop() {
			if ( timeline ) {
				timeline.kill();
				timeline = null;
			}
			gsap.killTweensOf( row );
		}

		// Passar de um bloco aberto para o outro: primeiro o aberto fecha até ao repouso, só depois o novo ganha fundo e abre.
		function open( index ) {
			if ( index === current ) {
				return;
			}
			current = index;
			stop();

			var target = index === 0 ? 1 : -1;
			var p = parseFloat( gsap.getProperty( row, '--p' ) ) || 0;
			var needsClose = Math.abs( p ) > 0.001 && Math.sign( p ) !== Math.sign( target );

			timeline = gsap.timeline();
			if ( needsClose ) {
				// power2.in acaba à velocidade máxima e o power4.out da abertura arranca à mesma: o movimento passa pelo repouso sem pausa.
				timeline.to( row, { '--p': 0, duration: reduceMotion ? 0 : CLOSE_DURATION * Math.abs( p ), ease: 'power2.in' } );
			}
			timeline.add( function () {
				blocks.forEach( function ( block, i ) {
					block.classList.toggle( 'is-open', i === index );
				} );
			} );
			timeline.to( row, { '--p': target, duration: reduceMotion ? 0 : DURATION, ease: EASE } );
		}

		function close() {
			current = -1;
			stop();
			blocks.forEach( function ( block ) {
				block.classList.remove( 'is-open' );
			} );
			gsap.to( row, { '--p': 0, duration: reduceMotion ? 0 : DURATION, ease: EASE, overwrite: true } );
		}

		var handlers = blocks.map( function ( block, index ) {
			var enter = function () {
				open( index );
			};
			var focusIn = function () {
				if ( block.querySelector( ':focus-visible' ) ) {
					open( index );
				}
			};
			block.addEventListener( 'pointerenter', enter );
			block.addEventListener( 'focusin', focusIn );
			return { block: block, enter: enter, focusIn: focusIn };
		} );

		row.addEventListener( 'pointerleave', close );
		row.addEventListener( 'focusout', function ( event ) {
			if ( ! row.contains( event.relatedTarget ) ) {
				close();
			}
		} );

		return function () {
			// Ao sair do desktop (redimensionar): volta ao repouso e limpa.
			handlers.forEach( function ( h ) {
				h.block.removeEventListener( 'pointerenter', h.enter );
				h.block.removeEventListener( 'focusin', h.focusIn );
				h.block.classList.remove( 'is-open' );
			} );
			row.removeEventListener( 'pointerleave', close );
			stop();
			current = -1;
			gsap.set( row, { clearProps: '--p' } );
		};
	} );
} )();

/**
 * Secção 3, entrada das imagens (P-047): cada imagem abre por recorte de cima para baixo (1 s, power4.inOut, como nas secções 5 e 7)
 * quando chega a 85 % do ecrã, com 0,4 s de espera; a segunda, ao lado, entra 0,12 s depois. Corre uma vez. Sem GSAP,
 * sem IntersectionObserver ou com "reduzir movimento" ficam visíveis (a visibility escondida é só em CSS).
 */
( function () {
	'use strict';

	var images = document.querySelectorAll( '.wow-general__image' );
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
					var side = el === images[ 1 ] && images[ 0 ].getBoundingClientRect().top === el.getBoundingClientRect().top;
					el.style.visibility = 'visible';
					gsap.fromTo( el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: 0.4 + ( side ? 0.12 : 0 ), clearProps: 'clipPath' } );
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
