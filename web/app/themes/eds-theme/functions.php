<?php

// Enqueue theme assets.
require_once __DIR__ . '/inc/functions/enqueue.php';

// Theme setup.
require_once __DIR__ . '/inc/functions/setup-theme.php';

// Register custom Gutenberg blocks.
require_once __DIR__ . '/inc/functions/register-blocks.php';

// Site settings (ACF options + local JSON path).
require_once __DIR__ . '/inc/functions/setup-acf.php';
