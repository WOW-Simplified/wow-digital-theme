<?php
/**
 * Tema WOW Digital.
 *
 * - Fontes do design (Zalando Sans Expanded e Zalando Sans), do Google Fonts (decisão P-002).
 * - GSAP + ScrollTrigger + Lenis, alojados no tema (decisão P-003).
 * - Cabeçalho slim e hero (secções 1 e 2 da página inicial).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Pesos em uso no design: Expanded 300/400/500 (+ 500 itálico) e Sans 300/400/500 (+ 300 itálico).
 * Para acrescentar pesos, alterar a URL.
 */
function wow_digital_fonts_url() {
	return 'https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:ital,wght@0,300;0,400;0,500;1,500&family=Zalando+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap';
}

/** Ligações do menu principal (provisórias: âncoras da página inicial). */
function wow_digital_nav_links() {
	return array(
		array( 'Hospitality', '#hospitality' ),
		array( 'Complete Solution', '#complete-solution' ),
		array( 'Projects', '#projects' ),
		array( 'About', '#about' ),
		array( 'Contacts', '#contacts' ),
	);
}

/**
 * Markup de blocos do menu.
 *
 * @param string $mode 'inline' (ligações visíveis, ecrãs grandes) ou 'overlay' (botão "Menu", tablet e mobile).
 */
function wow_digital_nav_block( $mode ) {
	if ( 'overlay' === $mode ) {
		$attrs = array(
			'overlayMenu'            => 'always',
			'className'              => 'wow-nav wow-nav--overlay',
			'ariaLabel'              => 'Menu',
			'overlayBackgroundColor' => 'white',
			'overlayTextColor'       => 'primary-900',
			'layout'                 => array( 'type' => 'flex', 'orientation' => 'vertical' ),
		);
	} else {
		$attrs = array(
			'overlayMenu' => 'never',
			'className'   => 'wow-nav wow-nav--inline',
			'ariaLabel'   => 'Principal',
			'layout'      => array( 'type' => 'flex', 'justifyContent' => 'left' ),
		);
	}
	$out = '<!-- wp:navigation ' . wp_json_encode( $attrs ) . " -->\n";
	foreach ( wow_digital_nav_links() as $link ) {
		$out .= '<!-- wp:navigation-link ' . wp_json_encode(
			array(
				'label'          => $link[0],
				'url'            => $link[1],
				'kind'           => 'custom',
				'isTopLevelLink' => true,
			)
		) . " /-->\n";
	}
	return $out . "<!-- /wp:navigation -->\n";
}

add_action(
	'init',
	function () {
		register_block_pattern_category( 'wow-digital', array( 'label' => 'WOW Digital' ) );
	}
);

// Classe "js" no <html> o mais cedo possível: o CSS só aplica a versão animada quando há JavaScript.
add_action(
	'wp_head',
	function () {
		// A página inicial mostra a loading page (preloader) e bloqueia o scroll até ela sair, só 1x por sessão do browser
		// (sessionStorage 'wowPreloaded'). Com ?loading=... na URL mostra sempre (para testar). Sem sessionStorage, mostra sempre.
		$loading = is_front_page()
			? " try{var s=sessionStorage.getItem('wowPreloaded')==='1';if(!s){sessionStorage.setItem('wowPreloaded','1');}}catch(e){var s=false;}"
				. " if(!s||/[?&]loading=/.test(location.search)){document.documentElement.classList.add('wow-loading');}"
			: '';
		echo "<script>document.documentElement.classList.add('js');" . $loading . "</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput
	},
	0
);

// BETA: escala do desenho acima de 1920 x 1080 (ver assets/css/scale-beta.css). Desligada por defeito: o site é igual ao de sempre.
// ?scale=beta liga (fica ligada na sessão do browser), ?scale=off desliga. Com ligada, o zoom do <html> é min(largura / 1920, altura / 1080)
// e só se aplica quando é maior do que 1; acompanha o redimensionar da janela.
add_action(
	'wp_head',
	function () {
		$js = "(function(){var d=document.documentElement,on=true,m=/[?&]scale=(beta|on|off)/.exec(location.search);"
			. "try{if(m){if(m[1]==='off'){sessionStorage.setItem('wowScale','off');}else{sessionStorage.removeItem('wowScale');}}on=sessionStorage.getItem('wowScale')!=='off';}catch(e){on=!(m&&m[1]==='off');}"
			. "if(!on){return;}"
			. "function a(){var z=Math.min(window.innerWidth/1920,window.innerHeight/1080);if(z>1.001){d.style.setProperty('--wow-zoom',z.toFixed(4));d.classList.add('wow-scale');}else{d.classList.remove('wow-scale');d.style.removeProperty('--wow-zoom');}}"
			. "a();window.addEventListener('resize',a);})();";
		echo '<script>' . $js . "</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput
	},
	0
);

// Modo escuro: aplica a escolha guardada antes de pintar, para não piscar. Por defeito, claro.
add_action(
	'wp_head',
	function () {
		echo "<script>try{if(localStorage.getItem('wowTheme')==='dark'){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput
	},
	0
);

// Viewport: minimum-scale=1 impede o Chrome móvel de alargar o viewport de layout (e as unidades vw) quando algo sai do ecrã;
// o zoom com os dedos continua permitido. O núcleo do WordPress já emite a sua etiqueta; esta vai no fim do <head>
// para que, sendo a última, prevaleça em todas as propriedades.
add_action(
	'wp_head',
	function () {
		echo '<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1" />' . "\n";
	},
	99
);

// Loading page da página inicial (logótipo wow_variable_1 sobre fundo primary/900). Duas versões para testar:
//   versão 2 (por defeito): logótipo grande em contorno, enche o "O" de 0 a 100 %, "clique" e a página sobe (decisão P-020);
//   versão 1 (?loading=1): logótipo pequeno com pulso em ondas no "O" (decisão P-019).
function wow_digital_preloader_paths() {
	return array(
		'w1' => 'M0 3.12984H59.07L94.22 119.83L133.12 2.58984H181.24L220.14 119.86L255.3 3.12984H313.22L245.79 206.31H197.09L156.46 90.1798L116.12 206.31H67.43L0 3.12984Z',
		'o'  => 'M317 104.59V104.02C317 46.1299 363.63 -0.870117 425.87 -0.870117C488.11 -0.870117 534.22 45.5199 534.22 103.44V104.02C534.22 153.93 499.54 195.72 450.12 206.31L425.58 158.48L400.36 206.31C351.13 195.79 317 154.46 317 104.59ZM477.21 104.59V104.02C477.21 74.9099 456.21 49.5599 425.35 49.5599C394.8 49.5599 374.35 74.3399 374.35 103.44V104.02C374.35 133.12 395.35 158.48 425.93 158.48C456.7 158.48 477.16 133.69 477.16 104.59H477.21Z',
		'w2' => 'M538.25 3.12984H597.32L632.47 119.83L671.37 2.58984H719.49L758.39 119.86L793.54 3.12984H851.46L784 206.31H735.34L694.71 90.1798L654.37 206.31H605.67L538.25 3.12984Z',
	);
}

add_action(
	'wp_body_open',
	function () {
		if ( ! is_front_page() ) {
			return;
		}
		$p       = wow_digital_preloader_paths();
		$variant = ( isset( $_GET['loading'] ) && '1' === $_GET['loading'] ) ? 1 : 2; // phpcs:ignore WordPress.Security.NonceVerification
		if ( 1 === $variant ) {
			echo '<div class="wow-preloader" data-variant="1" aria-hidden="true"><svg class="wow-preloader__logo" xmlns="http://www.w3.org/2000/svg" width="165" height="40" viewBox="0 0 851 206" fill="none">'
				. '<path class="wow-preloader__wave" d="' . $p['o'] . '"/>'
				. '<path class="wow-preloader__wave wow-preloader__wave--2" d="' . $p['o'] . '"/>'
				. '<path class="wow-preloader__letter" d="' . $p['w1'] . '"/>'
				. '<path class="wow-preloader__letter" d="' . $p['o'] . '"/>'
				. '<path class="wow-preloader__letter" d="' . $p['w2'] . '"/>'
				. "</svg></div>
"; // phpcs:ignore WordPress.Security.EscapeOutput
			return;
		}
		// Versão 2: contorno de cada letra, preenchimento com opacidade e o "O" com um preenchimento branco recortado em varrimento circular (estilo velocímetro).
		echo '<div class="wow-preloader" data-variant="2" aria-hidden="true"><svg class="wow-preloader__big" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 851 206" fill="none">'
			. '<defs><clipPath id="wow-fill-clip"><path class="wow-preloader__clip" d="M0 0"/></clipPath></defs>'
			. '<g class="wow-preloader__shape">'
			. '<path d="' . $p['w1'] . '"/><path d="' . $p['w2'] . '"/>'
			. '</g>'
			. '<g class="wow-preloader__o">'
			. '<path class="wow-preloader__o-base" d="' . $p['o'] . '"/>'
			. '<path class="wow-preloader__o-fill" clip-path="url(#wow-fill-clip)" d="' . $p['o'] . '"/>'
			. '</g>'
			. '</svg><p class="wow-preloader__text"><span class="wow-preloader__line">DIGITAL</span><span class="wow-preloader__line">EXPERIENCES</span></p></div>' . "
"; // phpcs:ignore WordPress.Security.EscapeOutput
	}
);

// A página inicial esconde o cabeçalho slim no topo (o menu grande faz parte do hero).
add_filter(
	'body_class',
	function ( $classes ) {
		if ( is_front_page() ) {
			$classes[] = 'has-wow-hero';
		}
		return $classes;
	}
);

// Site (front-end).
add_action(
	'wp_enqueue_scripts',
	function () {
		$uri     = get_template_directory_uri() . '/assets';
		$dir     = get_template_directory() . '/assets';
		$version = function ( $file ) use ( $dir ) {
			return file_exists( $dir . $file ) ? (string) filemtime( $dir . $file ) : wp_get_theme()->get( 'Version' );
		};
		$defer   = array(
			'in_footer' => true,
			'strategy'  => 'defer',
		);

		wp_enqueue_style( 'wow-digital-fonts', wow_digital_fonts_url(), array(), null );
		wp_enqueue_style( 'wow-digital-lenis', $uri . '/vendor/lenis/lenis.css', array(), '1.3.30' );
		$hero_deps = array( 'gsap', 'gsap-scrolltrigger', 'gsap-splittext', 'wow-digital-smooth-scroll' );
		if ( is_front_page() ) {
			wp_enqueue_style( 'wow-digital-preloader', $uri . '/css/preloader.css', array(), $version( '/css/preloader.css' ) );
		}
		wp_enqueue_style( 'wow-digital-hero', $uri . '/css/hero.css', array(), $version( '/css/hero.css' ) );
		wp_enqueue_style( 'wow-digital-general', $uri . '/css/general.css', array( 'wow-digital-hero' ), $version( '/css/general.css' ) );
		wp_enqueue_style( 'wow-digital-description', $uri . '/css/description.css', array( 'wow-digital-hero' ), $version( '/css/description.css' ) );
		wp_enqueue_style( 'wow-digital-blocks', $uri . '/css/blocks.css', array( 'wow-digital-hero' ), $version( '/css/blocks.css' ) );
		wp_enqueue_style( 'wow-digital-solution', $uri . '/css/solution.css', array( 'wow-digital-hero', 'wow-digital-blocks' ), $version( '/css/solution.css' ) );
		wp_enqueue_style( 'wow-digital-booking', $uri . '/css/booking.css', array( 'wow-digital-hero', 'wow-digital-blocks' ), $version( '/css/booking.css' ) );
		wp_enqueue_style( 'wow-digital-projects', $uri . '/css/projects.css', array( 'wow-digital-hero' ), $version( '/css/projects.css' ) );
		wp_enqueue_style( 'wow-digital-people', $uri . '/css/people.css', array( 'wow-digital-hero' ), $version( '/css/people.css' ) );
		wp_enqueue_style( 'wow-digital-footer-menu', $uri . '/css/footer-menu.css', array( 'wow-digital-hero' ), $version( '/css/footer-menu.css' ) );
		wp_enqueue_style( 'wow-digital-footer-end', $uri . '/css/footer-end.css', array( 'wow-digital-hero' ), $version( '/css/footer-end.css' ) );
		// Beta da escala acima de 1920 x 1080: só tem efeito com a classe wow-scale no <html> (?scale=beta); por último, para ganhar às outras.
		wp_enqueue_style( 'wow-digital-scale-beta', $uri . '/css/scale-beta.css', array( 'wow-digital-hero', 'wow-digital-solution', 'wow-digital-projects' ), $version( '/css/scale-beta.css' ) );

		// Modo escuro (versão de teste, P-083): só atua com data-theme="dark" no <html>.
		wp_enqueue_style( 'wow-digital-dark-mode', $uri . '/css/dark-mode.css', array( 'wow-digital-hero', 'wow-digital-scale-beta' ), $version( '/css/dark-mode.css' ) );
		wp_enqueue_script( 'wow-digital-dark-mode', $uri . '/js/dark-mode.js', array(), $version( '/js/dark-mode.js' ), $defer );

		// Scroll e animações (GSAP + ScrollTrigger + Lenis); ver assets/vendor/README.md e a decisão P-003.
		wp_enqueue_script( 'gsap', $uri . '/vendor/gsap/gsap.min.js', array(), '3.15.1', $defer );
		wp_enqueue_script( 'gsap-scrolltrigger', $uri . '/vendor/gsap/ScrollTrigger.min.js', array( 'gsap' ), '3.15.1', $defer );
		wp_enqueue_script( 'gsap-splittext', $uri . '/vendor/gsap/SplitText.min.js', array( 'gsap' ), '3.15.1', $defer );
		wp_enqueue_script( 'lenis', $uri . '/vendor/lenis/lenis.min.js', array(), '1.3.30', $defer );
		wp_enqueue_script(
			'wow-digital-smooth-scroll',
			$uri . '/js/smooth-scroll.js',
			array( 'gsap', 'gsap-scrolltrigger', 'lenis' ),
			$version( '/js/smooth-scroll.js' ),
			$defer
		);
		if ( is_front_page() ) {
			wp_enqueue_script( 'wow-digital-preloader', $uri . '/js/preloader.js', array( 'gsap' ), $version( '/js/preloader.js' ), $defer );
			$hero_deps[] = 'wow-digital-preloader';
		}
		wp_enqueue_script(
			'wow-digital-hero',
			$uri . '/js/hero.js',
			$hero_deps,
			$version( '/js/hero.js' ),
			$defer
		);
		wp_enqueue_script( 'wow-digital-video-modal', $uri . '/js/video-modal.js', array( 'wow-digital-smooth-scroll' ), $version( '/js/video-modal.js' ), $defer );
		wp_enqueue_script(
			'wow-digital-reveal',
			$uri . '/js/reveal.js',
			array( 'gsap', 'gsap-scrolltrigger', 'gsap-splittext', 'wow-digital-smooth-scroll' ),
			$version( '/js/reveal.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-blocks',
			$uri . '/js/blocks.js',
			array( 'gsap' ),
			$version( '/js/blocks.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-solution',
			$uri . '/js/solution.js',
			array( 'gsap' ),
			$version( '/js/solution.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-projects',
			$uri . '/js/projects.js',
			array( 'gsap', 'gsap-scrolltrigger', 'wow-digital-smooth-scroll' ),
			$version( '/js/projects.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-footer-menu',
			$uri . '/js/footer-menu.js',
			array( 'gsap' ),
			$version( '/js/footer-menu.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-footer-end',
			$uri . '/js/footer-end.js',
			array( 'gsap' ),
			$version( '/js/footer-end.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-people',
			$uri . '/js/people.js',
			array( 'gsap', 'gsap-scrolltrigger' ),
			$version( '/js/people.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-booking',
			$uri . '/js/booking.js',
			array( 'gsap' ),
			$version( '/js/booking.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-general',
			$uri . '/js/general.js',
			array( 'gsap' ),
			$version( '/js/general.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-underline',
			$uri . '/js/underline.js',
			array( 'gsap' ),
			$version( '/js/underline.js' ),
			$defer
		);
		wp_enqueue_script(
			'wow-digital-site-header',
			$uri . '/js/site-header.js',
			array( 'wow-digital-smooth-scroll', 'wow-digital-hero' ),
			$version( '/js/site-header.js' ),
			$defer
		);
	}
);

// Editor de blocos.
add_action(
	'after_setup_theme',
	function () {
		add_editor_style( wow_digital_fonts_url() );
		add_editor_style( 'assets/css/hero.css' );
		add_editor_style( 'assets/css/general.css' );
		add_editor_style( 'assets/css/description.css' );
		add_editor_style( 'assets/css/blocks.css' );
		add_editor_style( 'assets/css/solution.css' );
		add_editor_style( 'assets/css/booking.css' );
		add_editor_style( 'assets/css/projects.css' );
		add_editor_style( 'assets/css/people.css' );
		add_editor_style( 'assets/css/footer-menu.css' );
		add_editor_style( 'assets/css/footer-end.css' );
	}
);
