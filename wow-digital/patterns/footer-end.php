<?php
/**
 * Title: Footer end (secção 12)
 * Slug: wow-digital/footer-end
 * Categories: wow-digital
 * Description: Fecho da página: "WOW DIGITAL" gigante, a frase da marca, as ligações Complaints Book e Legal Documents e os direitos. Entra com movimento em assets/js/footer-end.js.
 */
$wow_year = '2026';
ob_start();
?>
<div class="wow-footer-end__inner">
	<p class="wow-footer-end__title" aria-label="WOW Digital"><span class="wow-footer-end__line" aria-hidden="true">WOW</span><span class="wow-footer-end__line" aria-hidden="true">DIGITAL</span></p>
	<div class="wow-footer-end__aside">
		<p class="wow-footer-end__tagline wow-footer-end__item">Hospitality Products, Brand Consultancy, Design &amp; Experience.</p>
		<div class="wow-footer-end__legal wow-footer-end__item">
			<div class="wow-footer-end__links">
				<a class="wow-footer__link" href="#"><span class="wow-btn__label">Complaints Book</span></a>
				<a class="wow-footer__link" href="#"><span class="wow-btn__label">Legal Documents</span></a>
			</div>
			<p class="wow-footer-end__rights"><span>All rights reserved</span> <span>&copy; <?php echo esc_html( $wow_year ); ?></span></p>
		</div>
	</div>
</div>
<?php
$wow_html = ob_get_clean();
?>
<!-- wp:group {"tagName":"section","className":"wow-footer-end"} -->
<section class="wp-block-group wow-footer-end"><!-- wp:html -->
<?php echo $wow_html; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<!-- /wp:html --></section>
<!-- /wp:group -->
