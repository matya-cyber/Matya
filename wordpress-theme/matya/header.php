<!doctype html>
<html dir="rtl" <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" href="<?php echo esc_url(get_template_directory_uri() . '/assets/images/icon.png'); ?>">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div class="top-accent"></div>

<!-- Masthead -->
<div class="masthead amazigh-pattern-dark">
  <div class="container masthead-inner">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="masthead-brand" aria-label="<?php echo esc_attr(get_bloginfo('name')); ?>">
      <div class="masthead-logo">
        <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo.png'); ?>" alt="ماتيا - Matya">
      </div>
      <div class="masthead-copy">
        <strong>مجلة ماتيا الرقمية</strong>
        <p>المرأة، الثقافة، المشاهير والجمال برؤية مغربية معاصرة</p>
      </div>
    </a>
    <div class="masthead-date">
      <strong><?php echo esc_html(wp_date('l j F Y')); ?></strong>
      <span>الدار البيضاء · المغرب</span>
    </div>
  </div>
</div>

<!-- Sticky Navigation Bar -->
<header class="site-header">
  <div class="container header-inner">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="brand-wordmark">ماتيا</a>

    <nav class="main-nav" aria-label="القائمة الرئيسية">
      <?php
      if (has_nav_menu('primary')) {
          wp_nav_menu(array(
              'theme_location' => 'primary',
              'container'      => false,
              'items_wrap'     => '<ul class="menu">%3$s</ul>',
              'fallback_cb'    => false,
          ));
      } else {
          $default_links = array(
              array('الواجهة', home_url('/')),
              array('مشاهير', home_url('/category/celebrities/')),
              array('مجتمع', home_url('/category/society/')),
              array('فن وثقافة', home_url('/category/art-culture/')),
              array('فيديوهات', home_url('/#videos')),
              array('موضة وجمال', home_url('/category/fashion-beauty/')),
              array('الأمازيغية', home_url('/category/amazigh/')),
              array('فن العيش', home_url('/category/lifestyle/')),
              array('أعمدة ومقالات', home_url('/category/chroniques/')),
          );
          echo '<ul class="menu">';
          foreach ($default_links as $idx => $item) {
              $active = ($idx === 0 && is_front_page()) ? ' class="active"' : '';
              echo '<li><a href="' . esc_url($item[1]) . '"' . $active . '>' . esc_html($item[0]) . '</a></li>';
          }
          echo '</ul>';
      }
      ?>
    </nav>

    <div class="header-actions">
      <button type="button" class="icon-btn" data-open-search aria-label="بحث">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
      </button>
      <button type="button" class="icon-btn mobile-toggle" data-toggle-menu aria-label="القائمة" aria-expanded="false">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="4" x2="20" y1="6" y2="6"></line>
          <line x1="4" x2="20" y1="12" y2="12"></line>
          <line x1="4" x2="20" y1="18" y2="18"></line>
        </svg>
      </button>
    </div>
  </div>

  <!-- Mobile Drawer -->
  <div class="mobile-drawer" id="matya-mobile-drawer">
    <?php
    if (has_nav_menu('primary')) {
        wp_nav_menu(array(
            'theme_location' => 'primary',
            'container'      => false,
            'items_wrap'     => '<ul>%3$s</ul>',
        ));
    } else {
        echo '<ul>';
        $mobile_links = array(
            array('الواجهة', home_url('/')),
            array('مشاهير', home_url('/category/celebrities/')),
            array('مجتمع', home_url('/category/society/')),
            array('فن وثقافة', home_url('/category/art-culture/')),
            array('فيديوهات', home_url('/#videos')),
            array('موضة وجمال', home_url('/category/fashion-beauty/')),
            array('الأمازيغية', home_url('/category/amazigh/')),
            array('فن العيش', home_url('/category/lifestyle/')),
            array('أعمدة ومقالات', home_url('/category/chroniques/')),
        );
        foreach ($mobile_links as $item) {
            echo '<li><a href="' . esc_url($item[1]) . '">' . esc_html($item[0]) . '</a></li>';
        }
        echo '</ul>';
    }
    ?>
  </div>
</header>

<!-- Breaking / Latest Headlines Ticker -->
<?php
$ticker_q = new WP_Query(array(
    'posts_per_page'      => 8,
    'post_status'         => 'publish',
    'ignore_sticky_posts' => true,
));
if ($ticker_q->have_posts()) :
    $ticker_items = array();
    while ($ticker_q->have_posts()) : $ticker_q->the_post();
        $cats = get_the_category();
        $cat_name = !empty($cats) ? $cats[0]->name : 'ماتيا';
        $ticker_items[] = array(
            'cat'   => $cat_name,
            'title' => get_the_title(),
            'url'   => get_permalink(),
        );
    endwhile;
    wp_reset_postdata();
?>
<div class="ticker-bar" aria-label="آخر الأخبار">
  <div class="container ticker-inner">
    <span class="ticker-label">آخر المستجدات</span>
    <div class="ticker-viewport">
      <div class="ticker-track">
        <?php for ($loop = 0; $loop < 2; $loop++) : ?>
          <?php foreach ($ticker_items as $t_item) : ?>
            <a class="ticker-item" href="<?php echo esc_url($t_item['url']); ?>">
              <strong><?php echo esc_html($t_item['cat']); ?>:</strong>
              <span><?php echo esc_html($t_item['title']); ?></span>
            </a>
          <?php endforeach; ?>
        <?php endfor; ?>
      </div>
    </div>
  </div>
</div>
<?php endif; ?>
