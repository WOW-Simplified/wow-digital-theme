/**
 * Hero (secções 1 e 2 da página inicial).
 *
 * Uma cena de ecrã inteiro (CSS sticky) dentro de uma zona de scroll mais alta; o scroll dirige a animação (scrub):
 *  - A: a imagem/vídeo cresce de um detalhe no fundo até ao ecrã inteiro (recorte clip-path);
 *  - C: o wordmark e o menu sobem com a página e saem;
 *  - botões: ficam por cima da imagem e passam o testemunho ao bloco B;
 *  - B: o bloco sobe de baixo depois de a imagem estar inteira.
 * Desktop: cresce em largura e altura (recorte clip-path; o recorte inicial vem do CSS: --wow-hero-from).
 * Tablet e mobile: sem cena de 100vh; a imagem é 16:9 (1920 x 1080 ajustada à largura), em fluxo normal, e o bloco B aparece com atraso.
 * Inspirado no site neutomni.com (GSAP + ScrollTrigger + Lenis). Com "reduzir movimento", fica a versão estática.
 */
( function () {
	'use strict';

	var hero = document.querySelector( '.wow-hero' );
	if ( ! hero ) {
		return;
	}

	var gsap = window.gsap;
	var ScrollTrigger = window.ScrollTrigger;
	var reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var stage = hero.querySelector( '.wow-hero__stage' );
	var top = hero.querySelector( '.wow-hero__top' );
	var media = hero.querySelector( '.wow-hero__media' );
	var image = hero.querySelector( '.wow-hero__image' ) || media;
	var card = hero.querySelector( '.wow-hero__card' );
	var cta = hero.querySelector( '.wow-hero__cta' );

	if ( ! gsap || ! ScrollTrigger || reduceMotion || ! stage || ! top || ! media || ! card || ! cta ) {
		hero.classList.add( 'is-static' );
		return;
	}

	gsap.registerPlugin( ScrollTrigger );

	// Entrada ao carregar, linha a linha: fade-in-up com desfoque inicial no texto do menu ("Digital experiences…")
	// e na frase ("We bring…"). Mesma técnica do bloco "blur reveal" de neutomni.com (SplitText por linhas, stagger).
	var intro = Array.prototype.slice.call( hero.querySelectorAll( '.wow-hero__tagline, .wow-hero__statement' ) );
	var runIntro = function () {
		intro.forEach( function ( el, index ) {
			if ( ! window.SplitText ) {
				el.style.visibility = 'visible';
				return;
			}
			gsap.registerPlugin( window.SplitText );
			window.SplitText.create( el, {
				type: 'lines',
				linesClass: 'wow-line',
				autoSplit: true, // volta a dividir quando a largura muda (as linhas mudam)
				onSplit: function ( self ) {
					el.style.visibility = 'visible';
					return gsap.fromTo(
						self.lines,
						{ opacity: 0, y: 16, filter: 'blur(5px)' },
						{
							opacity: 1,
							y: 0,
							filter: 'blur(0px)',
							duration: 0.7,
							ease: 'power2.out',
							stagger: 0.14,
							delay: 0.1 + index * 0.35, // a frase começa um pouco depois do texto do menu
							clearProps: 'filter,transform',
						}
					);
				},
			} );
		} );
	};
	// Botões por baixo da frase ("Explore Our Work", "Ask for a Demo"): mesma entrada, mais tarde e um a um.
	// Animam-se os botões e não o contentor, porque o contentor tem a saída ligada ao scroll (desktop).
	var introButtons = hero.querySelectorAll( '.wow-hero__cta .wow-btn' );
	var runButtons = function () {
		gsap.fromTo(
			introButtons,
			{ autoAlpha: 0, y: 16, filter: 'blur(5px)' },
			{
				autoAlpha: 1,
				y: 0,
				filter: 'blur(0px)',
				duration: 0.7,
				ease: 'power2.out',
				stagger: 0.14,
				delay: 1.1, // depois de a frase entrar
				clearProps: 'filter,transform',
			}
		);
	};

	// Imagem (P-045): abre por recorte de cima para baixo (1 s, power4.inOut, como nas secções 5 e 7) quando a loading page sai e a imagem
	// chega a 90 % do ecrã. No desktop o ecrã mostra só a faixa de baixo da imagem (o recorte do .wow-hero__media, ligado ao scroll), por isso
	// o recorte começa já aberto até ao topo dessa faixa: a faixa aparece logo a abrir. O estado inicial (fechado) vem do CSS.
	var runImage = function () {
		var from = getComputedStyle( hero ).getPropertyValue( '--wow-hero-from' ).trim();
		var isDesktop = window.matchMedia( '(min-width: 1536px)' ).matches;
		var top0 = isDesktop ? parseFloat( from ) || 0 : 0;
		ScrollTrigger.create( {
			trigger: image,
			start: 'top 90%',
			once: true,
			onEnter: function () {
				gsap.fromTo(
					image,
					{ clipPath: 'inset(0% 0% ' + ( 100 - top0 ) + '% 0%)' },
					{ clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', delay: 0.2 }
				);
			},
		} );
	};

	var runAll = function () {
		runImage();
		runIntro();
		runButtons();
	};
	// As entradas começam depois de a loading page sair (window.wowReady vem de preloader.js) e de as fontes carregarem.
	var preloaderDone = window.wowReady || Promise.resolve();
	if ( document.fonts && document.fonts.ready ) {
		Promise.all( [ document.fonts.ready, preloaderDone ] ).then( runAll );
	} else {
		preloaderDone.then( runAll );
	}

	/**
	 * Tablet e mobile: sem cena de 100vh. A imagem 16:9 desliza com o scroll normal; o bloco B entra por tempo, com atraso,
	 * quando a imagem aparece inteira, e sai (mais depressa) ao voltar atrás.
	 */
	function buildTablet() {
		var BLOCK_DELAY = 0.5; // s de espera depois de a imagem aparecer inteira

		var cardTl = gsap.timeline( { paused: true } );
		cardTl.fromTo( card, { yPercent: 120, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, BLOCK_DELAY );

		ScrollTrigger.create( {
			trigger: image,
			start: 'bottom bottom', // a imagem está toda no ecrã
			onEnter: function () {
				cardTl.timeScale( 1 ).play();
			},
			onLeaveBack: function () {
				cardTl.timeScale( 2 ).reverse(); // sai mais depressa do que entra
			},
		} );
	}

	gsap.matchMedia().add(
		{
			desktop: '(min-width: 1536px)',
			tablet: '(min-width: 1024px) and (max-width: 1535.98px)',
			mobile: '(max-width: 1023.98px)',
		},
		function ( context ) {
			if ( context.conditions.tablet || context.conditions.mobile ) {
				buildTablet();
				return function () {
					gsap.set( card, { clearProps: 'all' } );
				};
			}

			// Recorte inicial definido no CSS para cada layout.
			var from = getComputedStyle( hero ).getPropertyValue( '--wow-hero-from' ).trim();

			var tl = gsap.timeline( {
				defaults: { ease: 'none' },
				scrollTrigger: {
					id: 'wow-hero',
					trigger: hero,
					start: 'top top',
					end: 'bottom bottom',
					scrub: true,
					invalidateOnRefresh: true,
				},
			} );

			tl.fromTo( media, { clipPath: 'inset(' + from + ')' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55 }, 0 )
				.to( top, { yPercent: -120, duration: 0.45 }, 0 )
				.to( cta, { autoAlpha: 0, y: 12, duration: 0.1, ease: 'power1.in' }, 0.58 )
				.fromTo( card, { yPercent: 120, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.62 )
				.to( {}, { duration: 0.08 }, 0.92 );

			return function () {
				gsap.set( [ media, top, cta, card ], { clearProps: 'all' } );
			};
		}
	);
} )();
