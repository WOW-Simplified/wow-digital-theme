/**
 * Secção 10 (people), decisão P-060. Inspiração: alethia.earth (as imagens entram juntas ao centro, abrem-se para o sítio e andam a velocidades diferentes).
 * Movimento ligado ao scroll (scrub), em duas faixas de imagens:
 *  - abertura: as imagens de cada faixa começam amontoadas ao centro (mais pequenas) e abrem-se para a posição do Figma enquanto a faixa sobe no ecrã;
 *  - faixas: enquanto a faixa passa pelo ecrã, a de cima desliza para a esquerda e a de baixo para a direita (sentidos opostos);
 *  - parallax: cada imagem tem também um deslocamento vertical próprio (umas sobem mais depressa, outras mais devagar).
 * Os quatro blocos de passos abrem por recorte de cima para baixo (como as imagens das outras secções), um a seguir ao outro, quando chegam ao ecrã. Os textos usam o blur reveal do reveal.js.
 * Amplitudes menores em tablet e mobile. Com "reduzir movimento", sem GSAP/ScrollTrigger ou sem IntersectionObserver tudo fica na posição do Figma.
 */
( function () {
	'use strict';

	var section = document.querySelector( '.wow-people' );
	if ( ! section ) {
		return;
	}

	var gsap = window.gsap;
	var ScrollTrigger = window.ScrollTrigger;
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var root = document.documentElement;

	if ( ! gsap || ! ScrollTrigger || ! ( 'IntersectionObserver' in window ) || reduce ) {
		root.classList.add( 'wow-no-reveal' );
		return;
	}

	try {
		gsap.registerPlugin( ScrollTrigger );

		var strips = Array.prototype.slice.call( section.querySelectorAll( '.wow-people__strip' ) );
		var steps = section.querySelectorAll( '.wow-people__step' );
		var list = section.querySelector( '.wow-people__steps' );

		// Deslocamento vertical de cada imagem, em fração da amplitude (positivo: começa mais abaixo e sobe mais; negativo: o contrário).
		var PARALLAX = [ 1, -0.6, 0.8, -1, 0.5, -0.8, 0.7 ];

		gsap.matchMedia().add(
			{
				desktop: '(min-width: 1536px)',
				tablet: '(min-width: 1024px) and (max-width: 1535.98px)',
				mobile: '(max-width: 1023.98px)',
			},
			function ( context ) {
				var c = context.conditions;
				var drift = c.desktop ? 240 : c.tablet ? 160 : 80; // px que a faixa desliza para cada lado
				var rise = c.desktop ? 72 : c.tablet ? 48 : 32; // px de parallax vertical
				var spread = c.desktop ? 0.85 : 0.8; // fração da distância ao centro de onde as imagens partem

				strips.forEach( function ( strip, s ) {
					var track = strip.querySelector( '.wow-people__track' );
					var imgs = Array.prototype.slice.call( strip.querySelectorAll( '.wow-people__img' ) );
					var dir = 0 === s ? -1 : 1; // a de cima vai para a esquerda, a de baixo para a direita

					gsap.set( imgs, { visibility: 'visible' } );

					// Abertura: de uma pilha ao centro da faixa para a posição final (o ponto de partida recalcula-se a cada refresh).
					imgs.forEach( function ( img, i ) {
						gsap.fromTo(
							img,
							{
								x: function () {
									// distância do centro da imagem ao centro da faixa, pela posição no CSS (sem contar com transformações)
									return ( track.clientWidth / 2 - ( img.offsetLeft - track.offsetLeft + img.offsetWidth / 2 ) ) * spread;
								},
								scale: 0.8,
							},
							{
								x: 0,
								scale: 1,
								ease: 'power2.out',
								immediateRender: true,
								scrollTrigger: {
									trigger: strip,
									start: 'top 100%',
									end: 'top 40%',
									scrub: 0.6,
									invalidateOnRefresh: true,
								},
							}
						);

						// Parallax vertical, uma velocidade por imagem.
						var p = PARALLAX[ ( i + s * 3 ) % PARALLAX.length ] * rise;
						gsap.fromTo(
							img,
							{ y: p },
							{
								y: -p,
								ease: 'none',
								scrollTrigger: {
									trigger: strip,
									start: 'top bottom',
									end: 'bottom top',
									scrub: 0.6,
								},
							}
						);
					} );

					// A faixa desliza de lado enquanto passa pelo ecrã.
					gsap.fromTo(
						track,
						{ x: -dir * drift },
						{
							x: dir * drift,
							ease: 'none',
							scrollTrigger: {
								trigger: strip,
								start: 'top bottom',
								end: 'bottom top',
								scrub: 0.6,
							},
						}
					);
				} );

				return function () {
					strips.forEach( function ( strip ) {
						gsap.set( strip.querySelectorAll( '.wow-people__img, .wow-people__track' ), { clearProps: 'transform' } );
					} );
				};
			}
		);

		// Passos: abrem quando a lista chega a 85 % do ecrã (0,4 s de espera, como os textos).
		var io = new IntersectionObserver(
			function ( entries ) {
				if ( ! entries[ 0 ].isIntersecting ) {
					return;
				}
				io.disconnect();
				gsap.set( steps, { visibility: 'visible' } );
				// Cada bloco abre por recorte de cima para baixo, como as imagens das outras secções (1 s, power4.inOut), um a seguir ao outro.
				gsap.fromTo(
					steps,
					{ clipPath: 'inset(0% 0% 100% 0%)' },
					{ clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut', stagger: 0.12, delay: 0.4, clearProps: 'clipPath' }
				);
			},
			{ rootMargin: '0px 0px -15% 0px', threshold: 0.1 }
		);
		io.observe( list );
	} catch ( e ) {
		root.classList.add( 'wow-no-reveal' );
	}
} )();
