<?php
/**
 * Matya (ماتيا) Default Fallback Index Template
 */
get_header();
?>

<main class="portal-section">
  <div class="container">
    <div class="section-heading">
      <div>
        <h1><?php echo esc_html(is_home() && !is_front_page() ? single_post_title('', false) : 'أحدث المقالات'); ?></h1>
        <p>جميع منشورات مجلة ماتيا الرقمية</p>
      </div>
    </div>

    <?php if (have_posts()) : ?>
      <div class="archive-grid">
        <?php while (have_posts()) : the_post();
            $cats = get_the_category();
            $cat_name = !empty($cats) ? $cats[0]->name : 'ماتيا';
        ?>
          <article class="archive-card">
            <a href="<?php the_permalink(); ?>" style="display:flex;flex-direction:column;height:100%;">
              <img src="<?php echo esc_url(matya_thumb_url(get_the_ID(), 'matya-card')); ?>" alt="<?php echo esc_attr(get_the_title()); ?>">
              <div class="archive-card-body">
                <span class="kicker-dark" style="font-size:11px;"><?php echo esc_html($cat_name); ?></span>
                <h3><?php the_title(); ?></h3>
                <p style="margin:0 0 14px;font-size:13px;color:#6e5663;flex:1;"><?php echo esc_html(wp_trim_words(get_the_excerpt(), 18, '...')); ?></p>
                <small style="color:#6e5663;"><?php echo esc_html(get_the_date('j F Y')); ?></small>
              </div>
            </a>
          </article>
        <?php endwhile; ?>
      </div>
      <div style="margin-top:40px;text-align:center;">
        <?php the_posts_pagination(array('prev_text' => 'السابق', 'next_text' => 'التالي')); ?>
      </div>
    <?php else : ?>
      <p style="color:#6e5663;">لا توجد مقالات منشورة حالياً.</p>
    <?php endif; ?>
  </div>
</main>

<?php get_footer(); ?>
