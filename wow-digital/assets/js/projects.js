/**
 * Secções 8 e 9 (projects-description e projects), decisão P-050.
 *
 * Desktop (>= 1536): uma cena de ecrã inteiro (CSS sticky) dentro de uma zona de scroll alta; o scroll dirige a animação (scrub), como no hero:
 *  - 0 a 20 %: o quadrado de 360 x 360 cresce até ao ecrã inteiro (recorte clip-path) e passa a ser o projeto 01; o texto da secção 8 fica fixo e o quadrado tapa-o ao crescer (como o "We bring together" do hero), sem paragens: a expansão acompanha o scroll;
 *  - 20 a 30 %: o projeto 01 fica parado, inteiro (paragem);
 *  - 30 a 90 %: cada projeto entra de lado, da direita, por cima do anterior, que fica parado (inspiração: verostudio.com), cada um com a sua paragem (snap);
 *  - 90 a 100 %: o último projeto fica parado e a página segue para a secção seguinte.
 * Prev / Next andam um projeto (movem o scroll). No primeiro e no último ficam desativados.
 * Tablet e mobile: carrossel de scroll horizontal (um projeto por ecrã, com paragem); Prev / Next fazem scroll de um ecrã; o carrossel
 * abre por recorte de cima para baixo quando chega à vista. Sem GSAP/ScrollTrigger ou com "reduzir movimento": só o carrossel.
 */
( function () {
	'use strict';

	var root = document.querySelector( '.wow-projects' );
	if ( ! root ) {
		return;
	}

	var stage = root.querySelector( '.wow-projects__stage' );
	var media = root.querySelector( '.wow-projects__media' );
	var track = root.querySelector( '.wow-projects__track' );
	var panels = Array.prototype.slice.call( root.querySelectorAll( '.wow-projects__panel' ) );
	var prev = root.querySelector( '.wow-projects__prev' );
	var next = root.querySelector( '.wow-projects__next' );
	var count = panels.length;

	var gsap = window.gsap;
	var ScrollTrigger = window.ScrollTrigger;
	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	if ( ! gsap || ! ScrollTrigger || reduceMotion || ! stage || ! media || ! track || ! prev || ! next ) {
		root.classList.add( 'is-static' );
	}

	// Posição de cada paragem, em fração do scroll da cena (desktop).
	var SQUARE = 360; // lado do quadrado inicial (Figma)
	var EXPAND = 0.2; // o quadrado chega ao ecrã inteiro e o projeto 01 está inteiro
	var SLIDE = 0.3; // o projeto 01 fica parado entre 20 % e 30 %; só depois os outros começam a deslizar
	var LAST = 0.9; // o último projeto está inteiro
	var stops = [ EXPAND ];
	for ( var i = 1; i < count; i++ ) {
		stops.push( SLIDE + ( ( LAST - SLIDE ) * i ) / ( count - 1 ) );
	}

	var scene = null; // ScrollTrigger da cena (só no desktop)

	function setDisabled( button, disabled ) {
		button.setAttribute( 'aria-disabled', disabled ? 'true' : 'false' );
		button.tabIndex = disabled ? -1 : 0;
	}

	function currentIndex() {
		if ( scene ) {
			var p = scene.progress;
			var best = 0;
			stops.forEach( function ( s, n ) {
				if ( Math.abs( s - p ) < Math.abs( stops[ best ] - p ) ) {
					best = n;
				}
			} );
			return best;
		}
		return Math.round( track.scrollLeft / Math.max( track.clientWidth, 1 ) );
	}

	function updateButtons() {
		var index = currentIndex();
		setDisabled( prev, index <= 0 );
		setDisabled( next, index >= count - 1 );
	}

	function go( step ) {
		var index = Math.max( 0, Math.min( count - 1, currentIndex() + step ) );
		if ( scene ) {
			var y = scene.start + stops[ index ] * ( scene.end - scene.start );
			if ( window.wowLenis ) {
				window.wowLenis.scrollTo( y, { duration: 1.2 } );
			} else {
				window.scrollTo( { top: y, behavior: 'smooth' } );
			}
		} else {
			track.scrollTo( { left: index * track.clientWidth, behavior: 'smooth' } );
		}
	}

	prev.addEventListener( 'click', function () {
		go( -1 );
	} );
	next.addEventListener( 'click', function () {
		go( 1 );
	} );
	track.addEventListener( 'scroll', function () {
		if ( ! scene ) {
			updateButtons();
		}
	}, { passive: true } );
	updateButtons();

	if ( root.classList.contains( 'is-static' ) ) {
		return;
	}

	gsap.registerPlugin( ScrollTrigger );

	gsap.matchMedia().add(
		{
			desktop: '(min-width: 1536px)',
			carousel: '(max-width: 1535.98px)',
		},
		function ( context ) {
			if ( context.conditions.desktop ) {
				// A expansão (0 a 20 %) é livre, como no hero; só há paragens a partir do projeto 01.
				function nearestStop( value ) {
					if ( value < EXPAND ) {
						return value;
					}
					var points = stops.concat( [ 1 ] );
					return points.reduce( function ( best, point ) {
						return Math.abs( point - value ) < Math.abs( best - value ) ? point : best;
					}, points[ 0 ] );
				}

				var lenis = window.wowLenis;
				var hasLenis = !! lenis && 'function' === typeof lenis.scrollTo && 'function' === typeof lenis.on;
				var snapTimer = 0;
				var onLenisScroll = null;

				var triggerVars = {
					id: 'wow-projects',
					trigger: root,
					start: 'top top',
					end: 'bottom bottom',
					scrub: true,
					invalidateOnRefresh: true,
					onUpdate: function ( self ) {
							updateButtons();
							// Depois da expansão o recorte é inset(0): fora dele a imagem inteira corre sem máscara (o recorte forçava o ecrã inteiro a ser composto a cada frame).
							if ( self.progress >= EXPAND ) {
								if ( 'none' !== media.style.clipPath ) {
									media.style.clipPath = 'none';
								}
							}
						},
				};

				if ( ! hasLenis ) {
					// Sem Lenis: a paragem é do ScrollTrigger (a mais próxima do ponto onde o scroll acaba, sem projetar pela velocidade).
					triggerVars.snap = {
						snapTo: nearestStop,
						duration: { min: 0.3, max: 0.8 },
						inertia: false,
						delay: 0.1,
						ease: 'power2.inOut',
					};
				}

				var tl = gsap.timeline( {
					defaults: { ease: 'none' },
					scrollTrigger: triggerVars,
				} );
				scene = tl.scrollTrigger;

				if ( hasLenis ) {
					// Com Lenis a paragem também é do Lenis: o snap do ScrollTrigger mexia no scroll nativo enquanto o Lenis ainda
					// estava a deslizar, e os dois movimentos misturavam-se (cortes na transição). Agora, quando o scroll assenta,
					// o Lenis desliza suavemente até à paragem mais próxima: um só movimento.
					var snapNow = function () {
						if ( ! scene || scene.progress < EXPAND || scene.progress >= 1 ) {
							return;
						}
						var target = scene.start + nearestStop( scene.progress ) * ( scene.end - scene.start );
						var distance = Math.abs( target - lenis.scroll );
						if ( distance < 2 ) {
							return;
						}
						lenis.scrollTo( target, {
							duration: Math.min( 1, Math.max( 0.5, distance / 1400 ) ),
							easing: function ( t ) {
								return 1 - Math.pow( 1 - t, 3 );
							},
						} );
					};
					onLenisScroll = function () {
						window.clearTimeout( snapTimer );
						snapTimer = window.setTimeout( snapNow, 120 );
					};
					window.addEventListener( 'scroll', onLenisScroll, { passive: true } ); // todo o scroll (roda, teclado, barra), não só o do Lenis
				}

				// O recorte inicial (quadrado de 360 centrado e encostado ao fundo) em píxeis: o GSAP não interpola bem calc().
				tl.fromTo(
					media,
					{
						clipPath: function () {
							var side = Math.max( ( media.clientWidth - SQUARE ) / 2, 0 );
							return 'inset(' + Math.max( media.clientHeight - SQUARE, 0 ) + 'px ' + side + 'px 0px ' + side + 'px)';
						},
					},
					{ clipPath: 'inset(0px 0px 0px 0px)', duration: EXPAND },
					0
				)
					.to( {}, { duration: 1 - LAST }, LAST );

				// Cada projeto a partir do 02 entra da direita por cima do anterior, que fica parado (o 1.º segmento começa em SLIDE).
				panels.forEach( function ( panel, n ) {
					if ( 0 === n ) {
						return;
					}
					var from = 1 === n ? SLIDE : stops[ n - 1 ];
					tl.fromTo( panel, { xPercent: 100 }, { xPercent: 0, duration: stops[ n ] - from }, from );
				} );

				updateButtons();

				return function () {
					window.clearTimeout( snapTimer );
					if ( onLenisScroll ) {
						window.removeEventListener( 'scroll', onLenisScroll );
					}
					scene = null;
					gsap.set( [ media, track ].concat( panels ), { clearProps: 'all' } );
					updateButtons();
				};
			}

			// Tablet e mobile: o carrossel abre por recorte de cima para baixo quando chega a 85 % do ecrã.
			gsap.set( media, { clipPath: 'inset(0% 0% 100% 0%)' } );
			var trigger = ScrollTrigger.create( {
				trigger: media,
				start: 'top 85%',
				once: true,
				onEnter: function () {
					gsap.to( media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: 0.2, clearProps: 'clipPath' } );
				},
			} );
			return function () {
				trigger.kill();
				gsap.set( media, { clearProps: 'clipPath' } );
			};
		}
	);
} )();
