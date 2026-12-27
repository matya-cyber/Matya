<?php
/**
 * Matya (ماتيا) Front Page Template
 */
get_header();

if (!function_exists('matya_thumb_url')) {
    function matya_thumb_url($post_id, $size = 'matya-card') {
        $url = get_the_post_thumbnail_url($post_id, $size);
        if ($url) {
            return $url;
        }
        return 'data:image/svg+xml,' . rawurlencode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2c101f"/><stop offset="60%" stop-color="#4a1e36"/><stop offset="100%" stop-color="#8c072f"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ff79b8" font-family="sans-serif" font-size="36" font-weight="bold">ماتيا</text></svg>');
    }
}

if (!function_exists('matya_render_split_section')) {
    function matya_render_split_section($id, $title, $subtitle, $slug) {
        $q = matya_get_posts_by_slug($slug, 4);
        $posts = $q->posts;
        ?>
        <section id="<?php echo esc_attr($id); ?>">
          <div class="section-heading">
            <div>
              <h2><?php echo esc_html($title); ?></h2>
              <?php if ($subtitle) : ?>
                <p><?php echo esc_html($subtitle); ?></p>
              <?php endif; ?>
            </div>
          </div>

          <?php if (!empty($posts)) :
              $lead = $posts[0];
              $rest = array_slice($posts, 1, 3);
              $lead_cats = get_the_category($lead->ID);
              $lead_cat = !empty($lead_cats) ? $lead_cats[0]->name : $title;
          ?>
            <div class="split-grid">
              <a href="<?php echo esc_url(get_permalink($lead->ID)); ?>" class="split-lead">
                <img src="<?php echo esc_url(matya_thumb_url($lead->ID, 'matya-hero')); ?>" alt="<?php echo esc_attr(get_the_title($lead->ID)); ?>">
                <div class="hero-scrim"></div>
                <div class="split-lead-overlay">
                  <div class="meta-line">
                    <span class="kicker"><?php echo esc_html($lead_cat); ?></span>
                    <span>•</span>
                    <span><?php echo esc_html(get_the_date('j F Y', $lead->ID)); ?></span>
                  </div>
                  <h3><?php echo esc_html(get_the_title($lead->ID)); ?></h3>
                  <p><?php echo esc_html(wp_trim_words(get_the_excerpt($lead->ID), 20, '...')); ?></p>
                </div>
              </a>

              <div class="split-list">
                <?php foreach ($rest as $item) :
                    $icats = get_the_category($item->ID);
                    $icat = !empty($icats) ? $icats[0]->name : $title;
                ?>
                  <a href="<?php echo esc_url(get_permalink($item->ID)); ?>" class="split-item">
                    <div class="split-thumb">
                      <img src="<?php echo esc_url(matya_thumb_url($item->ID, 'matya-thumb')); ?>" alt="<?php echo esc_attr(get_the_title($item->ID)); ?>">
                    </div>
                    <div style="min-width:0;">
                      <span class="kicker-dark" style="font-size:11px;"><?php echo esc_html($icat); ?></span>
                      <h3><?php echo esc_html(get_the_title($item->ID)); ?></h3>
                      <small><?php echo esc_html(get_the_date('j F Y', $item->ID)); ?></small>
                    </div>
                  </a>
                <?php endforeach; ?>
              </div>
            </div>
          <?php else : ?>
            <p style="color:#6e5663;font-size:14px;">أضيفي مقالات في تصنيف <strong><?php echo esc_html($slug); ?></strong> لتظهر هنا تلقائياً.</p>
          <?php endif; ?>
        </section>
        <?php
    }
}

$hero_q = new WP_Query(array(
    'posts_per_page'      => 11,
    'post_status'         => 'publish',
    'ignore_sticky_posts' => true,
));
$hero_posts = $hero_q->posts;
$lead_post = !empty($hero_posts) ? $hero_posts[0] : null;
$carousel_posts = count($hero_posts) > 1 ? array_slice($hero_posts, 1, 10) : array();
?>

<main>
  <!-- 1. La une Dark Hero & Recent Carousel (without مختارات التحرير · عدد اليوم) -->
  <section id="la-une" class="hero-section">
    <div class="container">
      <div class="hero-shell">
        <?php if ($lead_post) :
            $lcats = get_the_category($lead_post->ID);
            $lcat = !empty($lcats) ? $lcats[0]->name : 'الواجهة';
        ?>
          <a href="<?php echo esc_url(get_permalink($lead_post->ID)); ?>" class="hero-lead">
            <img src="<?php echo esc_url(matya_thumb_url($lead_post->ID, 'matya-hero')); ?>" alt="<?php echo esc_attr(get_the_title($lead_post->ID)); ?>">
            <div class="hero-scrim"></div>
            <div class="hero-overlay">
              <div class="meta-line">
                <span class="kicker"><?php echo esc_html($lcat); ?></span>
                <span>•</span>
                <span><?php echo esc_html(get_the_date('j F Y', $lead_post->ID)); ?></span>
                <span>•</span>
                <span><?php echo esc_html(get_the_author_meta('display_name', $lead_post->post_author)); ?></span>
              </div>
              <h2><?php echo esc_html(get_the_title($lead_post->ID)); ?></h2>
              <p><?php echo esc_html(wp_trim_words(get_the_excerpt($lead_post->ID), 28, '...')); ?></p>
            </div>
          </a>
        <?php endif; ?>

        <?php if (!empty($carousel_posts)) : ?>
          <div>
            <div class="carousel-head">
              <h3>أحدث المقالات</h3>
              <div class="carousel-nav">
                <button type="button" class="carousel-btn" data-carousel-prev aria-label="السابق">→</button>
                <button type="button" class="carousel-btn" data-carousel-next aria-label="التالي">←</button>
              </div>
            </div>
            <div class="carousel-track" id="matya-hero-carousel">
              <?php foreach ($carousel_posts as $cp) :
                  $ccats = get_the_category($cp->ID);
                  $ccat = !empty($ccats) ? $ccats[0]->name : 'ماتيا';
              ?>
                <a href="<?php echo esc_url(get_permalink($cp->ID)); ?>" class="carousel-card">
                  <img src="<?php echo esc_url(matya_thumb_url($cp->ID, 'matya-card')); ?>" alt="<?php echo esc_attr(get_the_title($cp->ID)); ?>">
                  <div class="carousel-card-body">
                    <span class="kicker" style="font-size:11px;"><?php echo esc_html($ccat); ?></span>
                    <h4><?php echo esc_html(get_the_title($cp->ID)); ?></h4>
                    <p><?php echo esc_html(wp_trim_words(get_the_excerpt($cp->ID), 14, '...')); ?></p>
                    <div class="carousel-card-foot">
                      <span><?php echo esc_html(get_the_author_meta('display_name', $cp->post_author)); ?></span>
                      <span><?php echo esc_html(get_the_date('j F Y', $cp->ID)); ?></span>
                    </div>
                  </div>
                </a>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </section>

  <!-- 2. Two-Column Block 1: Celebrities / Society / Art-Culture + Weather & Social Sidebar -->
  <div class="portal-section">
    <div class="container">
      <div class="two-col-grid">
        <div class="main-col">
          <?php
          matya_render_split_section('celebrities', 'مشاهير', 'حوارات حصرية وكواليس النجوم', 'celebrities');
          matya_render_split_section('society', 'مجتمع', 'مبادرات نسائية وقضايا معاصرة', 'society');
          matya_render_split_section('art-culture', 'فن وثقافة', 'سينما، مسرح، موسيقى وأدب', 'art-culture');
          ?>
        </div>

        <aside class="sidebar-stack">
          <!-- Interactive Moroccan Cities Weather Card -->
          <section class="weather-card amazigh-pattern-dark" aria-label="الطقس في المغرب">
            <div class="weather-head">
              <div>
                <strong style="font-size:15px;">الطقس</strong>
                <div style="font-size:11px;color:rgba(255,255,255,.68);">المدن المغربية</div>
              </div>
              <select id="matya-city-select" aria-label="اختيار المدينة">
                <option value="casablanca">الدار البيضاء</option>
                <option value="rabat">الرباط</option>
                <option value="marrakech">مراكش</option>
                <option value="tangier">طنجة</option>
                <option value="agadir">أكادير</option>
                <option value="fez">فاس</option>
              </select>
            </div>
            <div class="weather-body">
              <div style="display:flex;align-items:baseline;justify-content:space-between;">
                <span class="weather-temp" id="matya-w-temp">23°</span>
                <span style="font-size:13px;color:#ff79b8;font-weight:700;" id="matya-w-cond">صافٍ ومشمس</span>
              </div>
              <div class="weather-metrics">
                <div><small style="color:rgba(255,255,255,.6);display:block;">الرطوبة</small><strong id="matya-w-hum">64%</strong></div>
                <div><small style="color:rgba(255,255,255,.6);display:block;">الرياح</small><strong id="matya-w-wind">16 كم/س</strong></div>
                <div><small style="color:rgba(255,255,255,.6);display:block;">الشعور</small><strong id="matya-w-feel">24°</strong></div>
              </div>
            </div>
          </section>

          <!-- Social Media Channels with Brand Gradient SVG Icons -->
          <section class="social-card" aria-label="تابعونا على الشبكات">
            <div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #e6dce2;">
              <strong style="font-size:17px;color:#210c17;">تابعونا على الشبكات</strong>
              <div style="font-size:12px;color:#6e5663;">مجلة ماتيا عبر المنصات الرسمية</div>
            </div>

            <?php
            $socials = array(
                array(
                    'name'   => 'إنستغرام',
                    'handle' => '@matya.culture',
                    'url'    => get_theme_mod('matya_instagram', 'https://www.instagram.com/matya.culture/'),
                    'cta'    => 'متابعة',
                    'svg'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
                ),
                array(
                    'name'   => 'يوتيوب',
                    'handle' => '@Matya_Culture',
                    'url'    => get_theme_mod('matya_youtube', MATYA_YT_URL),
                    'cta'    => 'اشتراك',
                    'svg'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
                ),
                array(
                    'name'   => 'تيك توك',
                    'handle' => 'قريباً',
                    'url'    => get_theme_mod('matya_tiktok', ''),
                    'cta'    => 'متابعة',
                    'svg'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.76a8.26 8.26 0 0 0 4.84 1.56V6.87a4.83 4.83 0 0 1-1.07-.18Z"/></svg>',
                ),
                array(
                    'name'   => 'فيسبوك',
                    'handle' => 'مجلة ماتيا',
                    'url'    => get_theme_mod('matya_facebook', 'https://www.facebook.com/profile.php?id=61596446979805'),
                    'cta'    => 'متابعة',
                    'svg'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.8h3l.45-3.4h-3.45V7.63c0-.99.27-1.66 1.7-1.66H17V2.92A24 24 0 0 0 14.37 2.8c-2.6 0-4.37 1.58-4.37 4.48V9.8H7v3.4h3V22h3.5Z"/></svg>',
                ),
                array(
                    'name'   => 'إكس (Twitter)',
                    'handle' => 'قريباً',
                    'url'    => get_theme_mod('matya_x', ''),
                    'cta'    => 'متابعة',
                    'svg'    => '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.38L6.5 22H3.4l7.24-8.28L1 2h6.4l4.41 5.83L18.9 2Zm-1.1 18.14h1.72L6.45 3.76H4.6l13.2 16.38Z"/></svg>',
                ),
            );
            foreach ($socials as $s) :
                $has_url = !empty($s['url']);
            ?>
              <div class="social-row">
                <div class="social-info">
                  <span class="social-badge matya-gradient"><?php echo $s['svg']; ?></span>
                  <div>
                    <span class="social-name"><?php echo esc_html($s['name']); ?></span>
                    <span class="social-handle"><?php echo esc_html($s['handle']); ?></span>
                  </div>
                </div>
                <?php if ($has_url) : ?>
                  <a href="<?php echo esc_url($s['url']); ?>" target="_blank" rel="noopener noreferrer" class="social-cta matya-gradient"><?php echo esc_html($s['cta']); ?></a>
                <?php else : ?>
                  <span style="font-size:11px;color:#6e5663;font-weight:600;">قريباً</span>
                <?php endif; ?>
              </div>
            <?php endforeach; ?>
          </section>
        </aside>
      </div>
    </div>
  </div>

  <!-- 3. Videos Band (Real @Matya_Culture YouTube full-length videos only, NO Shorts, NO header link, NO bottom strip) -->
  <?php
  $yt_videos = matya_get_youtube_videos();
  $main_video = !empty($yt_videos) ? $yt_videos[0] : null;
  $side_videos = count($yt_videos) > 1 ? array_slice($yt_videos, 1, 2) : array();
  ?>
  <section id="videos" class="videos-band amazigh-pattern-dark">
    <div class="container">
      <div class="section-heading dark">
        <div>
          <h2>فيديوهات</h2>
          <p>تقارير وحوارات مصوّرة من قناة ماتيا الرسمية على يوتيوب</p>
        </div>
      </div>

      <?php if ($main_video) : ?>
        <div class="videos-grid">
          <div class="video-main">
            <div class="video-frame">
              <iframe
                id="matya-main-yt-iframe"
                src="https://www.youtube.com/embed/<?php echo esc_attr($main_video['id']); ?>?rel=0"
                title="<?php echo esc_attr($main_video['title']); ?>"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            <div class="video-meta">
              <div class="meta-line">
                <span class="kicker" id="matya-yt-date"><?php echo esc_html($main_video['date']); ?></span>
                <span>•</span>
                <span id="matya-yt-views"><?php echo esc_html($main_video['views']); ?></span>
              </div>
              <h3 id="matya-yt-title"><?php echo esc_html($main_video['title']); ?></h3>
            </div>
          </div>

          <div class="video-playlist">
            <div class="video-playlist-head">
              <span>مقاطع أخرى من القناة</span>
              <span style="color:#ff79b8;"><?php echo esc_html(count($yt_videos)); ?> فيديوهات</span>
            </div>
            <div class="video-playlist-body">
              <?php foreach ($side_videos as $sv) : ?>
                <button
                  type="button"
                  class="playlist-card"
                  data-yt-id="<?php echo esc_attr($sv['id']); ?>"
                  data-yt-title="<?php echo esc_attr($sv['title']); ?>"
                  data-yt-date="<?php echo esc_attr($sv['date']); ?>"
                  data-yt-views="<?php echo esc_attr($sv['views']); ?>"
                >
                  <img src="<?php echo esc_url($sv['thumb']); ?>" alt="<?php echo esc_attr($sv['title']); ?>">
                  <div class="playlist-card-body">
                    <h4><?php echo esc_html($sv['title']); ?></h4>
                    <div class="meta-line" style="font-size:11px;color:rgba(255,255,255,.68);">
                      <span><?php echo esc_html($sv['date']); ?></span>
                      <span>•</span>
                      <span><?php echo esc_html($sv['views']); ?></span>
                    </div>
                  </div>
                </button>
              <?php endforeach; ?>
              <a href="<?php echo esc_url(get_theme_mod('matya_youtube', MATYA_YT_URL) . '/videos'); ?>" target="_blank" rel="noopener noreferrer" style="margin-top:auto;display:block;text-align:center;padding:10px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.15);color:#fff;font-size:13px;font-weight:700;">
                مشاهدة جميع الفيديوهات على يوتيوب
              </a>
            </div>
          </div>
        </div>
      <?php endif; ?>
    </div>
  </section>

  <!-- 4. Two-Column Block 2 (Stretched): Fashion & Beauty / Amazigh / Lifestyle + 4 Pure Pink Ad Slots -->
  <div class="portal-section">
    <div class="container">
      <div class="two-col-grid stretch">
        <div class="main-col">
          <?php matya_render_split_section('fashion-beauty', 'موضة وجمال', 'أناقة مغربية معاصرة واتجاهات الموسم', 'fashion-beauty'); ?>

          <!-- Amazigh Cultural Section -->
          <section id="amazigh">
            <div class="section-heading">
              <div>
                <h2>الأمازيغية</h2>
                <p>التراث، اللغة، الحِرف والهوية الأمازيغية المتجددة</p>
              </div>
            </div>
            <?php
            $amz_q = matya_get_posts_by_slug('amazigh', 4);
            $amz_posts = $amz_q->posts;
            if (!empty($amz_posts)) :
                $amz_lead = $amz_posts[0];
                $amz_rest = array_slice($amz_posts, 1, 3);
            ?>
              <div class="amazigh-box amazigh-pattern-light">
                <div class="amazigh-grid">
                  <a href="<?php echo esc_url(get_permalink($amz_lead->ID)); ?>" class="amazigh-lead">
                    <img src="<?php echo esc_url(matya_thumb_url($amz_lead->ID, 'matya-card')); ?>" alt="<?php echo esc_attr(get_the_title($amz_lead->ID)); ?>">
                    <div class="amazigh-lead-body">
                      <span class="kicker-dark" style="font-size:12px;">ملف الأمازيغية</span>
                      <h3><?php echo esc_html(get_the_title($amz_lead->ID)); ?></h3>
                      <p style="margin:0;font-size:14px;color:#6e5663;"><?php echo esc_html(wp_trim_words(get_the_excerpt($amz_lead->ID), 22, '...')); ?></p>
                    </div>
                  </a>
                  <div class="amazigh-side">
                    <?php foreach ($amz_rest as $ap) : ?>
                      <a href="<?php echo esc_url(get_permalink($ap->ID)); ?>" class="amazigh-mini">
                        <span class="kicker-dark" style="font-size:11px;"><?php echo esc_html(get_the_date('j F Y', $ap->ID)); ?></span>
                        <h3><?php echo esc_html(get_the_title($ap->ID)); ?></h3>
                        <p style="margin:0;font-size:12px;color:#6e5663;"><?php echo esc_html(wp_trim_words(get_the_excerpt($ap->ID), 12, '...')); ?></p>
                      </a>
                    <?php endforeach; ?>
                  </div>
                </div>
              </div>
            <?php else : ?>
              <p style="color:#6e5663;font-size:14px;">أضيفي مقالات في تصنيف <strong>amazigh</strong> لتظهر هنا تلقائياً.</p>
            <?php endif; ?>
          </section>

          <?php matya_render_split_section('lifestyle', 'فن العيش', 'سفر، ديكور، توازن وصحة يومية', 'lifestyle'); ?>
        </div>

        <!-- 4 Pure Pink Ad Spaces stretched flush with articles column -->
        <aside class="ads-column" aria-label="مساحات إعلانية">
          <?php for ($i = 1; $i <= 4; $i++) :
              $img = get_theme_mod("matya_ad_img_$i", '');
              $link = get_theme_mod("matya_ad_link_$i", '');
              $tone = ($i % 2 === 1) ? 'odd' : 'even';
              if ($img && $link) : ?>
                <a href="<?php echo esc_url($link); ?>" target="_blank" rel="noopener noreferrer" class="ad-slot <?php echo esc_attr($tone); ?>">
                  <img src="<?php echo esc_url($img); ?>" alt="">
                </a>
              <?php elseif ($img) : ?>
                <div class="ad-slot <?php echo esc_attr($tone); ?>">
                  <img src="<?php echo esc_url($img); ?>" alt="">
                </div>
              <?php else : ?>
                <div class="ad-slot <?php echo esc_attr($tone); ?>" aria-hidden="true"></div>
              <?php endif;
          endfor; ?>
        </aside>
      </div>
    </div>
  </div>

  <!-- 5. Chroniques (6-Column Vertical Portrait Grid, NO author initials badges) -->
  <section id="chroniques" class="chroniques-band">
    <div class="container">
      <div class="section-heading">
        <div>
          <h2>أعمدة ومقالات</h2>
          <p>آراء وقراءات فكرية وثقافية بأقلام كاتبات وكتّاب ماتيا</p>
        </div>
      </div>

      <?php
      $ch_q = matya_get_posts_by_slug('chroniques', 6);
      if ($ch_q->have_posts()) : ?>
        <div class="chroniques-grid">
          <?php while ($ch_q->have_posts()) : $ch_q->the_post(); ?>
            <article class="chronique-card">
              <a href="<?php the_permalink(); ?>" style="display:flex;flex-direction:column;height:100%;">
                <img src="<?php echo esc_url(matya_thumb_url(get_the_ID(), 'matya-chronique')); ?>" alt="<?php echo esc_attr(get_the_title()); ?>">
                <div class="chronique-body">
                  <div>
                    <span class="kicker-dark" style="font-size:11px;">عمود</span>
                    <h3><?php the_title(); ?></h3>
                  </div>
                  <div class="chronique-foot">
                    <strong><?php the_author(); ?></strong>
                    <span><?php echo esc_html(get_the_date('j F Y')); ?></span>
                  </div>
                </div>
              </a>
            </article>
          <?php endwhile; wp_reset_postdata(); ?>
        </div>
      <?php else : ?>
        <p style="color:#6e5663;font-size:14px;">أضيفي 6 مقالات في تصنيف <strong>chroniques</strong> مع صورة بارزة عمودية لتظهر في شبكة من 6 أعمدة.</p>
      <?php endif; ?>
    </div>
  </section>
</main>

<?php get_footer(); ?>
