<?php
/**
 * Register custom Gutenberg blocks.
 *
 * @package EDS_Theme
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register all theme blocks by scanning the src/blocks directory.
 *
 * Each block must have a block.json file in its own subdirectory.
 *
 * @return void
 */
function eds_theme_register_blocks(): void {
	$blocks_dir = get_theme_file_path( 'src/blocks' );

	if ( ! is_dir( $blocks_dir ) ) {
		return;
	}

	foreach ( glob( $blocks_dir . '/*/block.json' ) as $block_json ) {
		register_block_type( dirname( $block_json ) );
	}
}
add_action( 'init', 'eds_theme_register_blocks' );
