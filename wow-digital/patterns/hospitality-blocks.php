<?php
/**
 * Title: Hospitality blocks (secção 5)
 * Slug: wow-digital/hospitality-blocks
 * Categories: wow-digital
 * Description: Quatro colunas (Search, Discovery, Experience, Booking) com imagem. No desktop, ao passar o rato numa coluna a imagem passa a fundo da secção, os cartões ficam em contorno e o cartão ativo mostra o texto. Em tablet e mobile é um carrossel com "+". Movimento em assets/js/blocks.js.
 */
$wow_img = static function ( $name ) {
	return esc_url( get_theme_file_uri( 'assets/images/' . $name ) );
};
$wow_cards = array(
	array( '01', 'SEARCH', 'Every journey starts with a search. The first step in reaching future guests.', $wow_img( 'blocks-search.jpg' ) ),
	array( '02', 'DISCOVERY', "Spark interest and reveal each hotel's unique identity.", $wow_img( 'blocks-discovery.jpg' ) ),
	array( '03', 'EXPERIENCE', 'Turn every digital interaction into an intuitive, engaging experience.', $wow_img( 'blocks-experience.webp' ) ),
	array( '04', 'BOOKING', 'Simplify the booking journey and build confidence at every step.', $wow_img( 'blocks-booking.webp' ) ),
);
ob_start();
?>
<div class="wow-blocks__bg" aria-hidden="true">
<?php foreach ( $wow_cards as $i => $c ) : ?>
	<div class="wow-blocks__bgimg<?php echo $c[3] ? ' has-image' : ''; ?>" data-index="<?php echo (int) $i; ?>"<?php echo $c[3] ? ' style="background-image:url(' . $c[3] . ')"' : ''; ?>></div>
<?php endforeach; ?>
</div>
<div class="wow-blocks__row">
<?php foreach ( $wow_cards as $i => $c ) : ?>
	<article class="wow-blocks__card" data-index="<?php echo (int) $i; ?>" tabindex="0">
		<h3 class="wow-blocks__title"><span><?php echo esc_html( $c[0] ); ?></span><span><?php echo esc_html( $c[1] ); ?></span></h3>
		<div class="wow-blocks__box">
			<div class="wow-blocks__image<?php echo $c[3] ? ' has-image' : ''; ?>"<?php echo $c[3] ? ' style="background-image:url(' . $c[3] . ')"' : ''; ?>></div>
			<div class="wow-blocks__frame"></div>
			<div class="wow-blocks__panel"></div>
			<h3 class="wow-blocks__head" aria-hidden="true"><span><?php echo esc_html( $c[0] ); ?></span><span><?php echo esc_html( $c[1] ); ?></span></h3>
			<p class="wow-blocks__text"><?php echo esc_html( $c[2] ); ?></p>
			<button class="wow-blocks__plus" type="button" aria-expanded="false" aria-label="<?php echo esc_attr( $c[1] ); ?>"></button>
		</div>
	</article>
<?php endforeach; ?>
	<a class="wow-btn wow-btn--200 wow-blocks__cta" href="#demo">Start a Project</a>
</div>
<?php
$wow_html = ob_get_clean();
?>
<!-- wp:group {"tagName":"section","className":"wow-blocks"} -->
<section class="wp-block-group wow-blocks"><!-- wp:html -->
<?php echo $wow_html; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<!-- /wp:html --></section>
<!-- /wp:group -->
