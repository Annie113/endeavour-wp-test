<?php

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue frontend theme assets.
 *
 * @return void
 */
function eds_theme_enqueue_global_assets(): void {
	$style_relative_paths = array(
		'build/eds-theme.css',
	);

	foreach ( $style_relative_paths as $style_relative_path ) {
		$style_path = get_theme_file_path( $style_relative_path );

		if ( ! file_exists( $style_path ) ) {
			continue;
		}

		$style_handle       = sanitize_title( basename( $style_relative_path, '.css' ) );
		$style_asset_path   = str_replace( '.css', '.asset.php', $style_path );
		$style_asset_config = file_exists( $style_asset_path ) ? include $style_asset_path : array();
		$style_version      = $style_asset_config['version'] ?? filemtime( $style_path );

		wp_enqueue_style(
			$style_handle,
			get_theme_file_uri( $style_relative_path ),
			array(),
			$style_version
		);
	}

	$script_relative_path = 'build/eds-theme.js';
	$script_path          = get_theme_file_path( $script_relative_path );

	if ( file_exists( $script_path ) && ! wp_script_is( 'eds-theme', 'enqueued' ) ) {
		$script_asset_path   = str_replace( '.js', '.asset.php', $script_path );
		$script_asset_config = file_exists( $script_asset_path ) ? include $script_asset_path : array();
		$script_dependencies = $script_asset_config['dependencies'] ?? array();
		$script_version      = $script_asset_config['version'] ?? filemtime( $script_path );

		wp_enqueue_script(
			'eds-theme',
			get_theme_file_uri( $script_relative_path ),
			$script_dependencies,
			$script_version,
			true
		);
	}
}
add_action( 'wp_enqueue_scripts', 'eds_theme_enqueue_global_assets' );

/**
 * Enqueue theme styles inside the block editor iframe.
 *
 * This keeps ACF block previews visually aligned with the frontend
 * without loading frontend scripts into wp-admin.
 *
 * @return void
 */
function eds_theme_enqueue_block_editor_styles(): void {
	if ( ! is_admin() ) {
		return;
	}

	$style_relative_path = 'build/eds-theme.css';
	$style_path          = get_theme_file_path( $style_relative_path );

	if ( ! file_exists( $style_path ) ) {
		return;
	}

	$style_asset_path   = str_replace( '.css', '.asset.php', $style_path );
	$style_asset_config = file_exists( $style_asset_path ) ? include $style_asset_path : array();
	$style_version      = $style_asset_config['version'] ?? filemtime( $style_path );

	wp_enqueue_style(
		'eds-theme-editor',
		get_theme_file_uri( $style_relative_path ),
		array(),
		$style_version
	);
}
add_action( 'enqueue_block_assets', 'eds_theme_enqueue_block_editor_styles' );
