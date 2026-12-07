<?php
/**
 * Title: Projects (secções 8 e 9)
 * Slug: wow-digital/projects
 * Categories: wow-digital
 * Description: "Experience, reflected in our work" e os cinco projetos. No desktop é uma cena presa ao scroll: o quadrado cresce até ao ecrã inteiro e cada projeto entra de lado por cima do anterior (inspiração: verostudio.com); cada projeto tem o seu botão VIEW PROJECT. Em tablet e mobile é um carrossel. Movimento em assets/js/projects.js.
 */
$wow_projects = array(
	array( 'Four <br class="wow-projects__br">Seasons <br class="wow-projects__br">Fairways', 'Website &amp; Booking System', '01/05', 'Tailored resort website and members area designed to evolve.', 'https://www.youtube.com/watch?v=N-xuqy6x1Bw', 'projects-four-seasons-fairways.jpg' ),
	array( 'VDL Car Hire', 'Booking &amp; Feedback System', '02/05', 'Fully integrated website with live availability and pricing, an advanced backoffice system.', 'https://www.youtube.com/watch?v=6jGPe_WmUtg', 'projects-vdl-car-hire.jpg' ),
	array( 'Encosta do Lago', 'Website &amp; Booking System', '03/05', 'The design was fully refreshed to reflect the resort’s premium positioning.', 'https://www.youtube.com/watch?v=itNc_tGp6Eo', 'projects-encosta-do-lago.jpg' ),
	array( 'Training house', 'Website Training Center', '04/05', 'Fully customized e-commerce platform tailored for selling courses online.', 'https://www.youtube.com/watch?v=6Ue3DNlDcEA', 'projects-training-house.jpg' ),
	array( 'Icasia Studios', 'Brand Identity', '05/05', 'Full brand and digital launch, from creating the logo and stationery to designing products.', 'https://www.youtube.com/watch?v=W_FbkmfqFok', 'projects-icasia-studios.jpg' ),
);
ob_start();
?>
<div class="wow-projects__stage">
	<div class="wow-projects__intro wow-reveal-group">
		<h2 class="wow-projects__title wow-reveal"><span class="wow-projects__line">Experience, reflected</span> <span class="wow-projects__line">in our work</span></h2>
		<p class="wow-projects__lead wow-reveal">Our experience in hospitality is demonstrated through real projects. Discover two examples from our portfolio and explore the different contexts in which we bring our digital expertise to life.</p>
	</div>
	<div class="wow-projects__media">
		<div class="wow-projects__track">
<?php foreach ( $wow_projects as $i => $p ) : ?>
			<article class="wow-projects__panel<?php echo 0 === $i % 2 ? '' : ' is-alt'; ?><?php echo $p[5] ? ' has-image' : ''; ?>" data-index="<?php echo (int) $i; ?>" aria-label="<?php echo esc_attr( $p[2] ); ?>"<?php echo $p[5] ? ' style="--wow-project-image:url(' . esc_url( get_theme_file_uri( 'assets/images/' . $p[5] ) ) . ')"' : ''; ?>>
				<div class="wow-projects__info">
					<div class="wow-projects__head">
						<h3 class="wow-projects__name"><?php echo $p[0]; // phpcs:ignore WordPress.Security.EscapeOutput ?></h3>
						<p class="wow-projects__type"><?php echo $p[1]; // phpcs:ignore WordPress.Security.EscapeOutput ?></p>
					</div>
					<div class="wow-projects__meta">
						<span class="wow-projects__count"><?php echo esc_html( $p[2] ); ?></span>
						<p class="wow-projects__desc"><?php echo esc_html( $p[3] ); ?></p>
					</div>
				</div>
			<a class="wow-projects__view" href="<?php echo esc_url( $p[4] ); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr( 'View project: ' . wp_strip_all_tags( $p[0] ) ); ?>"><span>VIEW</span> <span>PROJECT</span></a>
			</article>
<?php endforeach; ?>
		</div>
		<div class="wow-projects__ui">
			<div class="wow-projects__nav wow-btn-group">
				<button class="wow-btn wow-projects__prev" type="button">Prev</button>
				<button class="wow-btn wow-projects__next" type="button">Next</button>
			</div>
		</div>
	</div>
</div>
<?php
$wow_html = ob_get_clean();
?>
<!-- wp:group {"tagName":"section","anchor":"projects","className":"wow-projects"} -->
<section id="projects" class="wp-block-group wow-projects"><!-- wp:html -->
<?php echo $wow_html; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<!-- /wp:html --></section>
<!-- /wp:group -->
