<?php
/**
 * Matya (ماتيا) Category & Archive Template
 */
get_header();

global $wp_query;
$archive_title = is_category() ? single_cat_title('', false) : (is_tag() ? single_tag_title('', false) : get_the_archive_title());
$archive_desc  = get_the_archive_description();
$post_count    = (int) $wp_query->found_posts;
?>

<main>
  <section class="page-hero amazigh-pattern-dark">
    <div class="container">
      <div style="font-size:12px;color:rgba(255,255,255,.7);margin-bottom:10px;">
        <a href="<?php echo esc_url(home_url('/')); ?>" style="color:#ff79b8;">الرئيسية</a>
        <span style="margin:0 6px;">/</span>
        <span>الأرشيف</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
        <div>
          <h1 style="margin:0;font-size:clamp(28px,3.5vw,42px);font-weight:800;color:#fff;"><?php echo esc_html($archive_title); ?></h1>
          <?php if ($archive_desc) : ?>
            <div style="margin-top:8px;font-size:15px;color:rgba(255,255,255,.78);max-width:680px;"><?php echo wp_kses_post($archive_desc); ?></div>
          <?php endif; ?>
        </div>
        <span style="font-size:13px;font-weight:700;color:#ff79b8;">
          <?php echo esc_html(number_format_i18n($post_count)); ?> مقال
        </span>
      </div>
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
                  <div style="border-top:1px solid #e6dce2;padding-top:10px;display:flex;justify-content:space-between;font-size:11px;color:#6e5663;">
                    <span><?php the_author(); ?></span>
                    <span><?php echo esc_html(get_the_date('j F Y')); ?></span>
                  </div>
                </div>
              </a>
            </article>
          <?php endwhile; ?>
        </div>

        <div style="margin-top:40px;text-align:center;">
          <?php
          the_posts_pagination(array(
              'mid_size'  => 2,
              'prev_text' => 'السابق',
              'next_text' => 'التالي',
          ));
          ?>
        </div>
      <?php else : ?>
        <div style="background:#fff;border:1px solid #e6dce2;border-radius:12px;padding:48px 24px;text-align:center;">
          <h2 style="margin:0 0 8px;font-size:20px;color:#210c17;">لا توجد مقالات في هذا القسم حالياً</h2>
          <p style="margin:0 0 20px;font-size:14px;color:#6e5663;">يمكنك العودة إلى الصفحة الرئيسية أو البحث في الأرشيف.</p>
          <a href="<?php echo esc_url(home_url('/')); ?>" class="matya-gradient" style="display:inline-block;padding:10px 22px;border-radius:8px;color:#fff;font-size:13px;font-weight:700;">العودة إلى الرئيسية</a>
        </div>
      <?php endif; ?>
    </div>
  </section>
</main>

<?php get_footer(); ?>
