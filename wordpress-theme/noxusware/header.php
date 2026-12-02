<!doctype html><html <?php language_attributes(); ?>><head><meta charset="<?php bloginfo('charset'); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head><body <?php body_class(); ?>>
<nav class="nw-nav"><div class="container nav-inner">
<a class="logo" href="<?php echo esc_url(home_url('/')); ?>"><span class="logo-mark">N</span><span>NoxusWare</span></a>
<div class="nav-links"><?php if(has_nav_menu('primary')){wp_nav_menu(array('theme_location'=>'primary','container'=>false,'items_wrap'=>'%3$s'));}else{noxusware_fallback_menu();} ?></div>
<div class="nav-actions"><a class="login" href="#contact">Login</a><a class="btn btn-primary" href="#contact">Get Started</a><button class="mobile-toggle" aria-label="Menu">☰</button></div>
</div></nav>
