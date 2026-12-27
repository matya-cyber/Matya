<?php
/**
 * Matya (ماتيا) Search Results Template
 */
get_header();
global $wp_query;
?>

<main>
  <section class="page-hero amazigh-pattern-dark">
    <div class="container">
      <h1 style="margin:0 0 12px;font-size:clamp(26px,3.2vw,38px);font-weight:800;color:#fff;">
        نتائج البحث: «<?php echo esc_html(get_search_query()); ?>»
      </h1>
      <p style="margin:0 0 20px;font-size:14px;color:rgba(255,255,255,.78);">
        تم العثور على <?php echo esc_html(number_format_i18n((int) $wp_query->found_posts)); ?> نتيجة
      </p>
      <form role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>" style="display:flex;gap:10px;max-width:560px;">
        <input type="search" name="s" value="<?php echo esc_attr(get_search_query()); ?>" placeholder="ابحثي عن مقال أو موضوع..." style="flex:1;border:1px solid rgba(255,255,255,.2);background:#210c17;color:#fff;border-radius:8px;padding:12px 14px;font-size:14px;">
        <button type="submit" class="matya-gradient" style="border:0;border-radius:8px;padding:12px 22px;color:#fff;font-weight:700;">بحث</button>
      </form>
    </div>
  </section>

  <section class="portal-section">
    <div class="container">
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
        <div style="background:#fff;border:1px solid #e6dce2;border-radius:12px;padding:48px 24px;text-align:center;">
          <h2 style="margin:0 0 8px;font-size:20px;color:#210c17;">لم نعثر على نتائج مطابقة</h2>
          <p style="margin:0;font-size:14px;color:#6e5663;">جربي كلمات بحث أخرى أو تصفحي أقسام المجلة من القائمة الرئيسية.</p>
        </div>
      <?php endif; ?>
    </div>
  </section>
</main>

<?php get_footer(); ?>
