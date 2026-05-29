<?php
/**
 * Team Member Card block — server-side render.
 *
 * This file is the PHP render callback for the dynamic block.
 * It is called automatically by WordPress when the block is rendered
 * on the frontend. The block attributes are available via $attributes.
 *
 * Available variables:
 *   $attributes (array)  — The block attribute values saved by the editor.
 *   $content    (string) — Inner blocks HTML (unused for this block).
 *   $block      (WP_Block) — The current block instance.
 *
 * Use get_block_wrapper_attributes() to output the correct wrapper attributes
 * (class, id, style, etc.) so that Gutenberg-generated classes are preserved.
 */

$name             = $attributes['name'] ?? '';
$job_title        = $attributes['jobTitle'] ?? '';
$bio              = $attributes['bio'] ?? '';
$photo_url        = $attributes['photoUrl'] ?? '';
$photo_alt        = $attributes['photoAlt'] ?? '';
$background_color = $attributes['backgroundColor'] ?? '#75d7ee';
$linkedin_url     = $attributes['linkedinUrl'] ?? '';
$github_url       = $attributes['githubUrl'] ?? '';
$linkedin_icon    = 'M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.16 18.74H5.24V9.35h2.92v9.39ZM6.7 8.06a1.69 1.69 0 1 1 0-3.38 1.69 1.69 0 0 1 0 3.38Zm12.05 10.68h-2.92v-4.57c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.65H9.64V9.35h2.8v1.28h.04a3.07 3.07 0 0 1 2.76-1.52c2.95 0 3.5 1.94 3.5 4.47v5.16h.01Z';
$github_icon      = 'M12 .5A12 12 0 0 0 8.2 23.89c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.3c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z';

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'team-member-card',
	)
);
?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( ! empty( $photo_url ) ) : ?>
		<div class="team-member-card-media" style="background-color: <?php echo esc_attr( $background_color ); ?>;">
			<img
				src="<?php echo esc_url( $photo_url ); ?>"
				alt="<?php echo esc_attr( $photo_alt ); ?>"
				loading="lazy"
			/>
		</div>
	<?php endif; ?>

	<div class="team-member-card-content">
		<?php if ( ! empty( $name ) ) : ?>
			<h3 class="team-member-card-name"><?php echo wp_kses_post( $name ); ?></h3>
		<?php endif; ?>

		<?php if ( ! empty( $job_title ) ) : ?>
			<p class="team-member-card-job-title"><?php echo wp_kses_post( $job_title ); ?></p>
		<?php endif; ?>

		<?php if ( ! empty( $bio ) ) : ?>
			<p class="team-member-card-bio"><?php echo wp_kses_post( $bio ); ?></p>
		<?php endif; ?>

		<?php if ( ! empty( $linkedin_url ) || ! empty( $github_url ) ) : ?>
			<div class="team-member-card-socials" aria-label="<?php esc_attr_e( 'Social links', 'eds-theme' ); ?>">
			<?php if ( ! empty( $linkedin_url ) ) : ?>
				<a
					href="<?php echo esc_url( $linkedin_url ); ?>"
					aria-label="<?php esc_attr_e( 'LinkedIn', 'eds-theme' ); ?>"
					target="_blank"
					rel="noopener noreferrer"
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
						<path d="<?php echo esc_attr( $linkedin_icon ); ?>" />
					</svg>
				</a>
			<?php endif; ?>

			<?php if ( ! empty( $github_url ) ) : ?>
				<a
					href="<?php echo esc_url( $github_url ); ?>"
					aria-label="<?php esc_attr_e( 'GitHub', 'eds-theme' ); ?>"
					target="_blank"
					rel="noopener noreferrer"
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
						<path d="<?php echo esc_attr( $github_icon ); ?>" />
					</svg>
				</a>
			<?php endif; ?>
			</div>
		<?php endif; ?>
	</div>
</div>
