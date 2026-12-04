/**
 * Secção 5 (hospitality-blocks), decisão P-031.
 *
 * Desktop (>= 1536, com rato): ao passar o rato (ou focar) numa coluna, a secção fica "ativa": a imagem da coluna passa a fundo da
 * secção, os cartões ficam em contorno e o cartão ativo enche com o texto. Ao sair do conjunto, reverte. As transições são em CSS
 * (curva e tempos do site de inspiração, brandonyasin.com/about): este script só põe as classes .is-active e .is-current.
 * Tablet e mobile: carrossel de scroll horizontal; o "+" abre/fecha o cartão (.is-open); no tablet com rato também se arrasta.
 */
( function () {
	'use strict';

	var section = document.querySelector( '.wow-blocks' );
	if ( ! section ) {
		return;
	}

	var row = section.querySelector( '.wow-blocks__row' );
	var cards = Array.prototype.slice.call( section.querySelectorAll( '.wow-blocks__card' ) );
	var bgs = Array.prototype.slice.call( section.querySelectorAll( '.wow-blocks__bgimg' ) );

	var desktop = window.matchMedia( '(min-width: 1536px) and (hover: hover) and (pointer: fine)' );

	/* ---------- Desktop: hover / foco ---------- */
	function activate( index ) {
		section.classList.add( 'is-active' );
		cards.forEach( function ( card, i ) {
			card.classList.toggle( 'is-current', i === index );
		} );
		bgs.forEach( function ( bg, i ) {
			bg.classList.toggle( 'is-current', i === index );
		} );
	}

	function deactivate() {
		section.classList.remove( 'is-active' );
		cards.forEach( function ( card ) {
			card.classList.remove( 'is-current' );
		} );
		bgs.forEach( function ( bg ) {
			bg.classList.remove( 'is-current' );
		} );
	}

	// O hover é só no bloco da imagem (.wow-blocks__box), não no título de cima (P-038). Ao sair de um bloco espera-se um instante: se o rato
	// passar para o bloco ao lado (16 de espaço) não há desativar/ativar; se for para o título ou para fora, desativa.
	var leaveTimer = null;
	cards.forEach( function ( card, index ) {
		var box = card.querySelector( '.wow-blocks__box' );
		box.addEventListener( 'pointerenter', function ( event ) {
			if ( desktop.matches && event.pointerType !== 'touch' ) {
				window.clearTimeout( leaveTimer );
				activate( index );
			}
		} );
		box.addEventListener( 'pointerleave', function ( event ) {
			if ( desktop.matches && event.pointerType !== 'touch' ) {
				leaveTimer = window.setTimeout( deactivate, 80 );
			}
		} );
		card.addEventListener( 'focus', function () {
			if ( desktop.matches && card.matches( ':focus-visible' ) ) {
				activate( index );
			}
		} );
	} );

	row.addEventListener( 'pointerleave', function () {
		if ( desktop.matches ) {
			deactivate();
		}
	} );

	row.addEventListener( 'focusout', function ( event ) {
		if ( desktop.matches && ! row.contains( event.relatedTarget ) ) {
			deactivate();
		}
	} );

	// Ao sair do modo desktop (redimensionar), limpa o estado.
	if ( desktop.addEventListener ) {
		desktop.addEventListener( 'change', deactivate );
	}

	/* ---------- Tablet e mobile: "+" ---------- */
	cards.forEach( function ( card ) {
		var plus = card.querySelector( '.wow-blocks__plus' );
		if ( ! plus ) {
			return;
		}
		plus.addEventListener( 'click', function () {
			var open = ! card.classList.contains( 'is-open' );
			cards.forEach( function ( other ) {
				other.classList.remove( 'is-open' );
				var p = other.querySelector( '.wow-blocks__plus' );
				if ( p ) {
					p.setAttribute( 'aria-expanded', 'false' );
				}
			} );
			if ( open ) {
				card.classList.add( 'is-open' );
				plus.setAttribute( 'aria-expanded', 'true' );
			}
		} );
	} );

	/* ---------- Carrossel: arrastar com o rato (quando não é desktop) ---------- */
	var drag = null;
	row.addEventListener( 'pointerdown', function ( event ) {
		if ( desktop.matches || event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest( '.wow-blocks__plus, .wow-blocks__cta' ) ) {
			return;
		}
		drag = { x: event.clientX, left: row.scrollLeft, moved: false };
	} );
	window.addEventListener( 'pointermove', function ( event ) {
		if ( ! drag ) {
			return;
		}
		var dx = event.clientX - drag.x;
		if ( Math.abs( dx ) > 4 ) {
			drag.moved = true;
			row.classList.add( 'is-dragging' );
		}
		row.scrollLeft = drag.left - dx;
	} );
	window.addEventListener( 'pointerup', function () {
		if ( drag ) {
			row.classList.remove( 'is-dragging' );
			drag = null;
		}
	} );

	/* ---------- Reveal ao entrar no ecrã (P-037) ----------
	 * Cada coluna, quando chega a 85 % do ecrã: o título entra com blur reveal (como o hero) e a imagem abre por recorte, de baixo
	 * para cima, a assentar de uma escala de 1,15 a 1 (inspiração: brandonyasin.com/about). Colunas que entram juntas escalonam 0,12 s,
	 * da esquerda para a direita; o botão entra por último. No carrossel (tablet e mobile) cada cartão entra quando chega à vista.
	 * Corre uma vez. Sem GSAP, sem IntersectionObserver ou com "reduzir movimento" tudo fica visível (as regras de visibility são em CSS). */
	( function () {
		var root = document.documentElement;
		var gsap = window.gsap;
		var targets = section.querySelectorAll( '.wow-blocks__title, .wow-blocks__box, .wow-blocks__cta' );
		var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( ! gsap || ! ( 'IntersectionObserver' in window ) || reduce ) {
			root.classList.add( 'wow-no-reveal' );
			return;
		}
		try {
			var DELAY = 0.4; // s depois de chegar ao ecrã (o ritmo do P-030)
			var STEP = 0.12; // s entre colunas que entram juntas
			var pending = [];
			var timer = null;
			var seen = 0;

			function play( card, delay ) {
				var title = card.querySelector( '.wow-blocks__title' );
				var box = card.querySelector( '.wow-blocks__box' );
				var image = card.querySelector( '.wow-blocks__image' );
				title.style.visibility = 'visible';
				box.style.visibility = 'visible';
				gsap.fromTo( title.children, { opacity: 0, y: 16, filter: 'blur(5px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out', stagger: 0.14, delay: delay, clearProps: 'opacity,filter,transform' } );
				gsap.fromTo( box, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: delay, clearProps: 'clipPath' } );
				gsap.fromTo( image, { scale: 1.15 }, { scale: 1, duration: 1.2, ease: 'power3.out', delay: delay, clearProps: 'transform' } );
			}

			function flush() {
				timer = null;
				pending.sort( function ( a, b ) {
					return a.getBoundingClientRect().left - b.getBoundingClientRect().left;
				} );
				pending.forEach( function ( card, i ) {
					play( card, DELAY + i * STEP );
				} );
				seen += pending.length;
				pending = [];
			}

			var io = new IntersectionObserver( function ( entries ) {
				entries.forEach( function ( entry ) {
					if ( ! entry.isIntersecting ) {
						return;
					}
					io.unobserve( entry.target );
					if ( entry.target.classList.contains( 'wow-blocks__cta' ) ) {
						var cta = entry.target;
						cta.style.visibility = 'visible';
						gsap.fromTo( cta, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: DELAY + 4 * STEP + 0.5, clearProps: 'opacity,transform' } );
						return;
					}
					pending.push( entry.target );
					if ( ! timer ) {
						timer = window.setTimeout( flush, 50 );
					}
				} );
			}, { rootMargin: '0px 0px -15% 0px', threshold: 0.1 } );

			cards.forEach( function ( card ) {
				io.observe( card );
			} );
			var button = section.querySelector( '.wow-blocks__cta' );
			if ( button ) {
				io.observe( button );
			}
		} catch ( e ) {
			Array.prototype.forEach.call( targets, function ( t ) {
				t.style.visibility = 'visible';
			} );
		}
	} )();
} )();
