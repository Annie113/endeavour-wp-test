<?php
/**
 * Site settings options and ACF JSON configuration.
 *
 * @package EDS_Theme
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Force ACF local JSON path to this theme.
 *
 * @param string $path Existing save path.
 * @return string
 */
function eds_theme_acf_save_json_path( string $path ): string {
	$theme_path = get_stylesheet_directory() . '/acf-json';
	return is_dir( $theme_path ) ? $theme_path : $path;
}
add_filter( 'acf/settings/save_json', 'eds_theme_acf_save_json_path' );

/**
 * Add this theme path as ACF local JSON load point.
 *
 * @param array<int, string> $paths Existing load paths.
 * @return array<int, string>
 */
function eds_theme_acf_load_json_paths( array $paths ): array {
	$paths[] = get_stylesheet_directory() . '/acf-json';
	return array_values( array_unique( $paths ) );
}
add_filter( 'acf/settings/load_json', 'eds_theme_acf_load_json_paths' );
