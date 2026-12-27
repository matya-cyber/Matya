<div class="top-accent"></div>

<footer class="site-footer amazigh-pattern-dark">
  <div class="container">
    <div class="footer-grid">
      <!-- Brand Column (Logo only, no circular icon) -->
      <div>
        <a href="<?php echo esc_url(home_url('/')); ?>" class="footer-logo" aria-label="ماتيا">
          <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo.png'); ?>" alt="ماتيا - Matya">
        </a>
        <p style="margin:14px 0 0;font-size:14px;color:rgba(255,255,255,.78);max-width:340px;line-height:1.8;">
          منصة إعلامية رقمية تُعنى بقضايا المرأة، الثقافة المغربية والأمازيغية، الموضة، الفن وأخبار المشاهير بروح عصرية راقية.
        </p>
      </div>

      <!-- Navigation Links -->
      <div>
        <h3 style="margin:0 0 16px;font-size:15px;font-weight:800;color:#fff;">أقسام المجلة</h3>
        <?php
        if (has_nav_menu('footer')) {
            wp_nav_menu(array(
                'theme_location' => 'footer',
                'container'      => false,
                'menu_class'     => 'footer-links',
            ));
        } else {
        ?>
        <div class="footer-links">
          <a href="<?php echo esc_url(home_url('/category/celebrities/')); ?>">مشاهير</a>
          <a href="<?php echo esc_url(home_url('/category/society/')); ?>">مجتمع</a>
          <a href="<?php echo esc_url(home_url('/category/art-culture/')); ?>">فن وثقافة</a>
          <a href="<?php echo esc_url(home_url('/#videos')); ?>">فيديوهات</a>
          <a href="<?php echo esc_url(home_url('/category/fashion-beauty/')); ?>">موضة وجمال</a>
          <a href="<?php echo esc_url(home_url('/category/amazigh/')); ?>">الأمازيغية</a>
          <a href="<?php echo esc_url(home_url('/category/lifestyle/')); ?>">فن العيش</a>
          <a href="<?php echo esc_url(home_url('/category/chroniques/')); ?>">أعمدة ومقالات</a>
        </div>
        <?php } ?>
      </div>

      <!-- Newsletter Box -->
      <div>
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;color:#fff;">النشرة البريدية</h3>
        <p style="margin:0 0 14px;font-size:13px;color:rgba(255,255,255,.72);">
          توصّلي أسبوعياً بأهم الملفات والحوارات الحصرية من مجلة ماتيا.
        </p>
        <form class="footer-form" action="<?php echo esc_url(home_url('/')); ?>" method="get" data-newsletter-form>
          <input type="email" name="newsletter_email" required placeholder="أدخلي بريدك الإلكتروني" aria-label="البريد الإلكتروني">
          <button type="submit" class="matya-gradient">اشتراك</button>
        </form>
        <p data-newsletter-msg style="display:none;margin:10px 0 0;font-size:12px;color:#ff79b8;font-weight:600;">
          شكراً لاشتراكك في نشرة ماتيا الأسبوعية.
        </p>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© <?php echo esc_html(wp_date('Y')); ?> ماتيا (Matya) — جميع الحقوق محفوظة</span>
      <div style="display:flex;gap:18px;">
        <a href="<?php echo esc_url(get_theme_mod('matya_instagram', 'https://www.instagram.com/matya.culture/')); ?>" target="_blank" rel="noopener noreferrer">إنستغرام</a>
        <a href="<?php echo esc_url(get_theme_mod('matya_youtube', MATYA_YT_URL)); ?>" target="_blank" rel="noopener noreferrer">يوتيوب</a>
        <a href="<?php echo esc_url(get_theme_mod('matya_facebook', 'https://www.facebook.com/profile.php?id=61596446979805')); ?>" target="_blank" rel="noopener noreferrer">فيسبوك</a>
      </div>
    </div>
  </div>
</footer>

<!-- Search Modal Overlay -->
<div class="search-modal" id="matya-search-modal" role="dialog" aria-modal="true" aria-label="البحث في ماتيا">
  <div class="search-box">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
      <strong style="font-size:16px;color:#210c17;">ابحثي في أرشيف ماتيا</strong>
      <button type="button" data-close-search aria-label="إغلاق" style="background:transparent;border:0;font-size:22px;color:#6e5663;line-height:1;">×</button>
    </div>
    <form role="search" method="get" action="<?php echo esc_url(home_url('/')); ?>">
      <input type="search" name="s" value="<?php echo esc_attr(get_search_query()); ?>" placeholder="اكتبي كلمة البحث..." autofocus>
      <button type="submit" class="matya-gradient">بحث</button>
    </form>
  </div>
</div>

<?php wp_footer(); ?>
</body>
</html>
