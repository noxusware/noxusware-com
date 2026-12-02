<?php
if (!defined('ABSPATH')) exit;
function noxusware_setup(){
  add_theme_support('title-tag');
  add_theme_support('post-thumbnails');
  add_theme_support('custom-logo');
  register_nav_menus(array('primary'=>'Primary Menu'));
}
add_action('after_setup_theme','noxusware_setup');
function noxusware_assets(){
  wp_enqueue_style('noxusware-style',get_stylesheet_uri(),array(), '1.0.0');
  wp_enqueue_script('noxusware-script',get_template_directory_uri().'/assets/main.js',array(), '1.0.0',true);
}
add_action('wp_enqueue_scripts','noxusware_assets');
function noxusware_fallback_menu(){
 echo '<a href="#product">Product</a><a href="#how-it-works">How It Works</a><a href="#solutions">Solutions</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>';
}
