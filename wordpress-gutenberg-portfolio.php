<?php
/**
 * Plugin Name: Alpesh Gutenberg Portfolio Blocks
 * Description: A collection of accessible, responsive Gutenberg blocks demonstrating custom WordPress block development.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: Alpesh Vasan
 * License: GPL-2.0-or-later
 * Text Domain: alpesh-gutenberg-portfolio
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AGPB_VERSION', '1.0.0' );
define( 'AGPB_PATH', plugin_dir_path( __FILE__ ) );
define( 'AGPB_URL', plugin_dir_url( __FILE__ ) );

/**
 * Register the editor bundle and frontend styles.
 */
function agpb_register_assets() {
	$asset_file = AGPB_PATH . 'build/index.asset.php';
	$asset      = file_exists( $asset_file )
		? require $asset_file
		: array(
			'dependencies' => array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
			'version'      => AGPB_VERSION,
		);

	wp_register_script(
		'agpb-editor',
		AGPB_URL . 'build/index.js',
		$asset['dependencies'],
		$asset['version'],
		true
	);

	wp_register_style(
		'agpb-style',
		AGPB_URL . 'build/style-index.css',
		array(),
		AGPB_VERSION
	);

	wp_register_style(
		'agpb-editor-style',
		AGPB_URL . 'build/index.css',
		array( 'wp-edit-blocks' ),
		AGPB_VERSION
	);
}
add_action( 'init', 'agpb_register_assets' );

/**
 * Render the hero block on the frontend.
 */
function agpb_render_hero( $attributes ) {
	$title       = isset( $attributes['title'] ) ? $attributes['title'] : '';
	$description = isset( $attributes['description'] ) ? $attributes['description'] : '';
	$button_text = isset( $attributes['buttonText'] ) ? $attributes['buttonText'] : '';
	$button_url  = isset( $attributes['buttonUrl'] ) ? $attributes['buttonUrl'] : '';
	$eyebrow     = isset( $attributes['eyebrow'] ) ? $attributes['eyebrow'] : '';

	ob_start();
	?>
	<section class="agpb-hero">
		<div class="agpb-container agpb-hero__inner">
			<?php if ( $eyebrow ) : ?><p class="agpb-eyebrow"><?php echo esc_html( $eyebrow ); ?></p><?php endif; ?>
			<?php if ( $title ) : ?><h1 class="agpb-hero__title"><?php echo esc_html( $title ); ?></h1><?php endif; ?>
			<?php if ( $description ) : ?><p class="agpb-hero__description"><?php echo esc_html( $description ); ?></p><?php endif; ?>
			<?php if ( $button_text && $button_url ) : ?>
				<a class="agpb-button" href="<?php echo esc_url( $button_url ); ?>"><?php echo esc_html( $button_text ); ?></a>
			<?php endif; ?>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Render services from block attributes.
 */
function agpb_render_services( $attributes ) {
	$heading = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
	$items   = isset( $attributes['items'] ) && is_array( $attributes['items'] ) ? $attributes['items'] : array();

	ob_start();
	?>
	<section class="agpb-section agpb-services">
		<div class="agpb-container">
			<?php if ( $heading ) : ?><h2 class="agpb-section__title"><?php echo esc_html( $heading ); ?></h2><?php endif; ?>
			<div class="agpb-grid">
				<?php foreach ( $items as $item ) :
					$item_title = isset( $item['title'] ) ? $item['title'] : '';
					$item_text  = isset( $item['text'] ) ? $item['text'] : '';
					?>
					<article class="agpb-card">
						<h3><?php echo esc_html( $item_title ); ?></h3>
						<p><?php echo esc_html( $item_text ); ?></p>
					</article>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Render testimonials from block attributes.
 */
function agpb_render_testimonials( $attributes ) {
	$heading = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
	$items   = isset( $attributes['items'] ) && is_array( $attributes['items'] ) ? $attributes['items'] : array();

	ob_start();
	?>
	<section class="agpb-section agpb-testimonials">
		<div class="agpb-container">
			<?php if ( $heading ) : ?><h2 class="agpb-section__title"><?php echo esc_html( $heading ); ?></h2><?php endif; ?>
			<div class="agpb-grid">
				<?php foreach ( $items as $item ) :
					$quote  = isset( $item['quote'] ) ? $item['quote'] : '';
					$name   = isset( $item['name'] ) ? $item['name'] : '';
					$role   = isset( $item['role'] ) ? $item['role'] : '';
					?>
					<figure class="agpb-card agpb-quote">
						<blockquote><p><?php echo esc_html( $quote ); ?></p></blockquote>
						<figcaption><strong><?php echo esc_html( $name ); ?></strong><?php if ( $role ) : ?><span><?php echo esc_html( $role ); ?></span><?php endif; ?></figcaption>
					</figure>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Render a conversion-focused call to action.
 */
function agpb_render_cta( $attributes ) {
	$heading    = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
	$description = isset( $attributes['description'] ) ? $attributes['description'] : '';
	$button_text = isset( $attributes['buttonText'] ) ? $attributes['buttonText'] : '';
	$button_url  = isset( $attributes['buttonUrl'] ) ? $attributes['buttonUrl'] : '';

	ob_start();
	?>
	<section class="agpb-cta">
		<div class="agpb-container agpb-cta__inner">
			<div>
				<?php if ( $heading ) : ?><h2><?php echo esc_html( $heading ); ?></h2><?php endif; ?>
				<?php if ( $description ) : ?><p><?php echo esc_html( $description ); ?></p><?php endif; ?>
			</div>
			<?php if ( $button_text && $button_url ) : ?>
				<a class="agpb-button agpb-button--light" href="<?php echo esc_url( $button_url ); ?>"><?php echo esc_html( $button_text ); ?></a>
			<?php endif; ?>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Register the custom block types.
 */
function agpb_register_blocks() {
	$blocks = array(
		'alpesh-portfolio/hero'         => 'agpb_render_hero',
		'alpesh-portfolio/services'     => 'agpb_render_services',
		'alpesh-portfolio/testimonials' => 'agpb_render_testimonials',
		'alpesh-portfolio/cta'          => 'agpb_render_cta',
	);

	foreach ( $blocks as $name => $render_callback ) {
		register_block_type(
			$name,
			array(
				'editor_script'   => 'agpb-editor',
				'style'           => 'agpb-style',
				'editor_style'    => 'agpb-editor-style',
				'render_callback' => $render_callback,
			)
		);
	}
}
add_action( 'init', 'agpb_register_blocks', 20 );
