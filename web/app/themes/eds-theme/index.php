<?php

get_header();

if ( have_posts() ) :
	while ( have_posts() ) :
		the_post();
		?>

		<main id="main" class="site-main">
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<header class="entry-header">
					<?php the_title( '<h1 class="entry-title">', '</h1>' ); ?>
				</header>

				<div class="entry-content">
					<?php the_content(); ?>
				</div>
			</article>
		</main>

		<?php
	endwhile;
endif;

get_footer();
