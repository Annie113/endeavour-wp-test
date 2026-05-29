<?php

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

?>

<footer class="site-footer">
	<div class="site-footer-inner">
		<p class="site-footer-brand"><?php bloginfo( 'name' ); ?></p>
		<p class="site-footer-meta">
			<?php esc_html_e( 'Built with a custom Team Member Card block.', 'eds-theme' ); ?>
		</p>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
