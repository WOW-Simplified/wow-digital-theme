<?php
/**
 * Title: Hero (secções 1 e 2)
 * Slug: wow-digital/hero
 * Categories: wow-digital
 * Description: Entrada da página inicial: wordmark, menu, frase, botões e imagem/vídeo que cresce até ao ecrã inteiro, com o bloco que sobe no fim. Animação em assets/js/hero.js.
 */
?>
<!-- wp:group {"tagName":"section","anchor":"top","className":"wow-hero"} -->
<section id="top" class="wp-block-group wow-hero"><!-- wp:group {"className":"wow-hero__stage"} -->
<div class="wp-block-group wow-hero__stage"><!-- wp:group {"className":"wow-hero__top"} -->
<div class="wp-block-group wow-hero__top"><!-- wp:html -->
<h1 class="wow-wordmark"><span class="screen-reader-text">WOW Digital</span><span class="wow-wordmark__track" aria-hidden="true"><span class="wow-wordmark__item">WOWDIGITAL</span><span class="wow-wordmark__item">WOWDIGITAL</span><span class="wow-wordmark__item">WOWDIGITAL</span><span class="wow-wordmark__item">WOWDIGITAL</span></span></h1>
<!-- /wp:html -->

<!-- wp:group {"className":"wow-hero__bar"} -->
<div class="wp-block-group wow-hero__bar"><!-- wp:paragraph {"className":"wow-hero__tagline"} -->
<p class="wow-hero__tagline">Digital experiences designed for hospitality.</p>
<!-- /wp:paragraph -->

<?php echo wow_digital_nav_block( 'inline' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>

<?php echo wow_digital_nav_block( 'overlay' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"className":"wow-hero__statement"} -->
<p class="wow-hero__statement">We bring together <em>strategy, creativity and technology to create digital experiences</em> for hotels and resorts.</p>
<!-- /wp:paragraph -->

<!-- wp:html -->
<div class="wow-hero__cta wow-btn-group"><a class="wow-btn" href="#projects"><span class="wow-label-long">Explore Our Work</span><span class="wow-label-short">Our Work</span></a><a class="wow-btn" href="#demo">Ask for a Demo</a></div>
<!-- /wp:html -->

<!-- wp:group {"className":"wow-hero__media"} -->
<div class="wp-block-group wow-hero__media"><!-- wp:group {"className":"wow-hero__image"} -->
<div class="wp-block-group wow-hero__image"><!-- wp:html -->
<video class="wow-hero__video" autoplay muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1"><source src="<?php echo esc_url( get_theme_file_uri( 'assets/videos/hero-previa-v3-25.mp4' ) ); ?>" type="video/mp4"><source src="<?php echo esc_url( get_theme_file_uri( 'assets/videos/hero-simulacao.webm' ) ); ?>" type="video/webm"></video>
<button type="button" class="wow-btn wow-hero__watch" data-video-src="<?php echo esc_url( get_theme_file_uri( 'assets/videos/hero-previa-v3-25.mp4' ) ); ?>"><span class="wow-hero__watch-label">Video</span></button>
<!-- /wp:html --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"wow-hero__card"} -->
<div class="wp-block-group wow-hero__card"><!-- wp:paragraph {"className":"wow-hero__card-text"} -->
<p class="wow-hero__card-text">From complete digital projects to our own booking system, we develop solutions shaped around each brand and its business needs.</p>
<!-- /wp:paragraph -->

<!-- wp:html -->
<a class="wow-btn wow-btn--solid" href="#demo">Ask for a Demo</a>
<!-- /wp:html --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
