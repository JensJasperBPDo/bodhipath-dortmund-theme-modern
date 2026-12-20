<?php
/**
 * Bodhi Path Dortmund – Theme-Funktionen.
 */
add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'bodhipath-dortmund', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );
	wp_enqueue_script( 'bodhipath-cal', get_template_directory_uri() . '/assets/js/calendar-toggle.js', array(), wp_get_theme()->get( 'Version' ), true );
	wp_enqueue_script( 'bodhipath-menu', get_template_directory_uri() . '/assets/js/mobile-menu.js', array(), wp_get_theme()->get( 'Version' ), true );
} );
add_action( 'after_setup_theme', function () {
	add_editor_style( 'style.css' );
} );

// Ohne das Plugin "ICS Calendar" soll kein Shortcode-Rohtext auf der Startseite stehen.
add_action('init',function(){if(!shortcode_exists('ics_calendar')){add_shortcode('ics_calendar','__return_empty_string');}},99);

// Bildpfade unabhängig vom Ordnernamen des Themes (z. B. bei Installation über Git Updater).
add_filter( 'render_block', function ( $content ) {
	return str_replace( '/wp-content/themes/bodhipath-dortmund/', trailingslashit( get_template_directory_uri() ), $content );
}, 20 );
