<?php
/**
 * Title: People (secção 10)
 * Slug: wow-digital/people
 * Categories: wow-digital
 * Description: "People, ideas and technology, working together": duas faixas de imagens (marcadores), o texto e "A way of working built on method and partnership" com quatro passos. As imagens abrem-se do centro, deslizam de lado em sentidos opostos e sobem a velocidades diferentes com o scroll (inspiração: alethia.earth; assets/js/people.js); os textos entram com blur reveal (assets/js/reveal.js).
 */
$wow_steps = array(
	array( '01', 'Understand the challenge', 'Explore the context, goals and needs before defining the right response.' ),
	array( '02', 'Bring expertise together', 'Combine strategy, design and development according to each project’s requirements.' ),
	array( '03', 'Work in partnership', 'Build a collaborative relationship through open dialogue at every stage.' ),
	array( '04', 'Deliver with care', 'Attend to every detail so each solution is ready to perform at launch.' ),
);
ob_start();
?>
<div class="wow-people__strip wow-people__strip--a" data-count="3" aria-hidden="true">
	<div class="wow-people__track">
		<span class="wow-people__img"></span><span class="wow-people__img"></span><span class="wow-people__img"></span>
	</div>
</div>
<div class="wow-people__intro">
	<h2 class="wow-people__title wow-reveal">People, ideas and technology, working together</h2>
	<p class="wow-people__lead wow-reveal">We believe meaningful digital experiences come from combining business understanding, creative thinking and technical execution. That connection shapes the way we approach every project.</p>
</div>
<div class="wow-people__strip wow-people__strip--b" data-count="4" aria-hidden="true">
	<div class="wow-people__track">
		<span class="wow-people__img"></span><span class="wow-people__img"></span><span class="wow-people__img"></span><span class="wow-people__img"></span>
	</div>
</div>
<div class="wow-people__method">
	<h3 class="wow-people__subtitle wow-reveal">A way of working built on method and partnership.</h3>
	<ol class="wow-people__steps">
<?php foreach ( $wow_steps as $s ) : ?>
		<li class="wow-people__step">
			<span class="wow-people__num" aria-hidden="true"><?php echo esc_html( $s[0] ); ?></span>
			<div class="wow-people__step-text">
				<h4 class="wow-people__step-title"><?php echo esc_html( $s[1] ); ?></h4>
				<p class="wow-people__step-desc"><?php echo esc_html( $s[2] ); ?></p>
			</div>
		</li>
<?php endforeach; ?>
	</ol>
</div>
<?php
$wow_html = ob_get_clean();
?>
<!-- wp:group {"tagName":"section","anchor":"people","className":"wow-people wow-reveal-group"} -->
<section id="people" class="wp-block-group wow-people wow-reveal-group"><!-- wp:html -->
<?php echo $wow_html; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<!-- /wp:html --></section>
<!-- /wp:group -->
