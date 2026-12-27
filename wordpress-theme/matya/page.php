<?php
/**
 * Matya (ماتيا) Static Page Template
 */
get_header();
?>

<main class="portal-section">
  <div class="container">
    <?php while (have_posts()) : the_post(); ?>
      <article class="single-wrap">
        <span class="kicker-dark" style="font-size:12px;">مجلة ماتيا</span>
        <h1><?php the_title(); ?></h1>
        <?php if (has_post_thumbnail()) : ?>
          <img class="single-featured" src="<?php echo esc_url(get_the_post_thumbnail_url(get_the_ID(), 'matya-hero')); ?>" alt="<?php echo esc_attr(get_the_title()); ?>">
        <?php endif; ?>
        <div class="single-content">
          <?php the_content(); ?>
        </div>
      </article>
    <?php endwhile; ?>
  </div>
</main>

<?php get_footer(); ?>
