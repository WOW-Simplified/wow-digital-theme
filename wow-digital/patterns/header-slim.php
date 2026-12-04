<?php
/**
 * Title: Cabeçalho slim
 * Slug: wow-digital/header-slim
 * Categories: wow-digital
 * Inserter: false
 * Description: Cabeçalho fixo. Na página inicial só aparece ao fazer scroll para cima (ver assets/js/site-header.js).
 */

$wow_home = esc_url( home_url( '/' ) );
$wow_logo = esc_url( get_theme_file_uri( 'assets/images/wow-logo-horizontal.svg' ) );
?>
<!-- wp:group {"tagName":"header","className":"wow-header"} -->
<header class="wp-block-group wow-header"><!-- wp:group {"className":"wow-header__inner"} -->
<div class="wp-block-group wow-header__inner"><!-- wp:html -->
<a class="wow-header__logo" href="<?php echo $wow_home; ?>"><img src="<?php echo $wow_logo; ?>" alt="WOW Digital" width="220" height="28"></a>
<a class="wow-header__wordmark" href="<?php echo $wow_home; ?>"><span class="screen-reader-text">WOW Digital</span><span aria-hidden="true">WOWDIGITAL</span></a>
<!-- /wp:html -->

<!-- wp:paragraph {"className":"wow-header__tagline"} -->
<p class="wow-header__tagline">Digital experiences designed for hospitality.</p>
<!-- /wp:paragraph -->

<?php echo wow_digital_nav_block( 'inline' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>

<!-- wp:html -->
<a class="wow-btn wow-btn--text wow-btn--block wow-header__demo" href="#demo"><span class="wow-btn__label">Ask for a Demo</span></a>
<!-- /wp:html -->

<?php echo wow_digital_nav_block( 'overlay' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
<!-- /wp:group --></header>
<!-- /wp:group -->
