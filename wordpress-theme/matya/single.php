<?php
/**
 * Matya (ماتيا) Single Article Template
 */
get_header();
?>

<main class="portal-section">
  <div class="container">
    <?php while (have_posts()) : the_post();
        $cats = get_the_category();
        $primary_cat = !empty($cats) ? $cats[0] : null;
    ?>
      <article class="single-wrap">
        <nav style="font-size:12px;color:#6e5663;margin-bottom:14px;" aria-label="مسار التنقل">
          <a href="<?php echo esc_url(home_url('/')); ?>" style="color:#ba0055;font-weight:700;">الرئيسية</a>
          <?php if ($primary_cat) : ?>
            <span style="margin:0 6px;">/</span>
            <a href="<?php echo esc_url(get_category_link($primary_cat->term_id)); ?>" style="color:#6e5663;"><?php echo esc_html($primary_cat->name); ?></a>
          <?php endif; ?>
        </nav>

        <?php if ($primary_cat) : ?>
          <span class="kicker-dark" style="font-size:13px;"><?php echo esc_html($primary_cat->name); ?></span>
        <?php endif; ?>

        <h1><?php the_title(); ?></h1>

        <div class="meta-line light" style="padding-bottom:16px;border-bottom:1px solid #e6dce2;">
          <strong style="color:#210c17;"><?php the_author(); ?></strong>
          <span>•</span>
          <span><?php echo esc_html(get_the_date('j F Y')); ?></span>
          <?php if (has_tag()) : ?>
            <span>•</span>
            <span><?php the_tags('', '، ', ''); ?></span>
          <?php endif; ?>
        </div>

        <?php if (has_post_thumbnail()) : ?>
          <img class="single-featured" src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'matya-hero')); ?>" alt="<?php echo esc_attr(get_the_title()); ?>">
        <?php endif; ?>

        <div class="single-content">
          <?php the_content(); ?>
        </div>
      </article>

      <!-- Related Articles -->
      <?php
      if ($primary_cat) :
          $rel_q = new WP_Query(array(
              'cat'                 => $primary_cat->term_id,
              'post__not_in'        => array(get_the_ID()),
              'posts_per_page'      => 3,
              'ignore_sticky_posts' => true,
          ));
          if ($rel_q->have_posts()) :
      ?>
        <section style="max-width:1100px;margin:48px auto 0;">
          <div class="section-heading">
            <div>
              <h2>مقالات ذات صلة</h2>
              <p>مختارات من قسم <?php echo esc_html($primary_cat->name); ?></p>
            </div>
          </div>
          <div class="archive-grid">
            <?php while ($rel_q->have_posts()) : $rel_q->the_post(); ?>
              <article class="archive-card">
                <a href="<?php the_permalink(); ?>" style="display:flex;flex-direction:column;height:100%;">
                  <img src="<?php echo esc_url(matya_thumb_url(get_the_ID(), 'matya-card')); ?>" alt="<?php echo esc_attr(get_the_title()); ?>">
                  <div class="archive-card-body">
                    <span class="kicker-dark" style="font-size:11px;"><?php echo esc_html($primary_cat->name); ?></span>
                    <h3><?php the_title(); ?></h3>
                    <small style="margin-top:auto;color:#6e5663;"><?php echo esc_html(get_the_date('j F Y')); ?></small>
                  </div>
                </a>
              </article>
            <?php endwhile; wp_reset_postdata(); ?>
          </div>
        </section>
      <?php
          endif;
      endif;
      ?>
    <?php endwhile; ?>
  </div>
</main>

<?php get_footer(); ?>
