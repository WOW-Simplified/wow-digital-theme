<?php
/**
 * Title: Footer menu (secção 11)
 * Slug: wow-digital/footer-menu
 * Categories: wow-digital
 * Description: Rodapé de navegação: logótipo, dois botões (Contact Us, Ask for a Demo) e três grupos (Navigation, Office, Social). A navegação usa a mesma lista do cabeçalho (wow_digital_nav_links). Entra com movimento em assets/js/footer-menu.js.
 */
$wow_logo   = esc_url( get_theme_file_uri( 'assets/images/wow-logo-stacked.svg' ) );
$wow_office = array( 'Av. Duarte Pacheco', '13 Fracção C', '8135-104 Almancil' );
$wow_social = array(
	array( 'LinkedIn', '#' ),
	array( 'Behance', '#' ),
	array( 'Instagram', '#' ),
);
ob_start();
?>
<div class="wow-footer-menu__inner">
	<a class="wow-footer-menu__logo" href="#top" aria-label="WOW Digital, back to top"><img src="<?php echo $wow_logo; // phpcs:ignore WordPress.Security.EscapeOutput ?>" width="185" height="64" alt="WOW Digital"></a>
	<div class="wow-footer-menu__cta wow-btn-group">
		<a class="wow-btn wow-btn--on-dark" href="#contacts">Contact Us</a>
		<a class="wow-btn wow-btn--on-dark" href="#demo">Ask for a Demo</a>
	</div>
	<div class="wow-footer-menu__cols">
		<nav class="wow-footer-menu__group wow-footer-menu__group--nav" aria-label="Footer">
			<p class="wow-footer-menu__label wow-footer-menu__item">Navigation</p>
			<ul class="wow-footer-menu__list">
<?php foreach ( wow_digital_nav_links() as $link ) : ?>
				<li><a class="wow-footer__link wow-footer-menu__item" href="<?php echo esc_url( $link[1] ); ?>"><span class="wow-btn__label"><?php echo esc_html( $link[0] ); ?></span></a></li>
<?php endforeach; ?>
			</ul>
		</nav>
		<div class="wow-footer-menu__group">
			<p class="wow-footer-menu__label wow-footer-menu__item">Office</p>
			<address class="wow-footer-menu__list">
<?php foreach ( $wow_office as $line ) : ?>
				<span class="wow-footer-menu__text wow-footer-menu__item"><?php echo esc_html( $line ); ?></span>
<?php endforeach; ?>
			</address>
		</div>
		<nav class="wow-footer-menu__group" aria-label="Social">
			<p class="wow-footer-menu__label wow-footer-menu__item">Social</p>
			<ul class="wow-footer-menu__list">
<?php foreach ( $wow_social as $link ) : ?>
				<li><a class="wow-footer__link wow-footer-menu__item" href="<?php echo esc_url( $link[1] ); ?>" target="_blank" rel="noopener"><span class="wow-btn__label"><?php echo esc_html( $link[0] ); ?></span></a></li>
<?php endforeach; ?>
			</ul>
		</nav>
	</div>
</div>
<?php
$wow_html = ob_get_clean();
?>
<!-- wp:group {"tagName":"section","anchor":"contacts","className":"wow-footer-menu"} -->
<section id="contacts" class="wp-block-group wow-footer-menu"><!-- wp:html -->
<?php echo $wow_html; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<!-- /wp:html --></section>
<!-- /wp:group -->
