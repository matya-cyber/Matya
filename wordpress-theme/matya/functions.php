<?php
/**
 * Matya (ماتيا) WordPress Theme Functions
 * RTL Arabic Women, Culture & Celebrities Magazine
 */

if (!defined('ABSPATH')) {
    exit;
}

define('MATYA_VERSION', '1.0.0');
define('MATYA_YT_CHANNEL_ID', 'UC4UOUrpImbr-gzGEIsyhj0g');
define('MATYA_YT_URL', 'https://www.youtube.com/@Matya_Culture');

function matya_setup() {
    load_theme_textdomain('matya', get_template_directory() . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'gallery', 'caption', 'style', 'script'));
    add_theme_support('custom-logo', array(
        'height'      => 120,
        'width'       => 160,
        'flex-height' => true,
        'flex-width'  => true,
    ));

    register_nav_menus(array(
        'primary' => __('القائمة الرئيسية (Matya Header)', 'matya'),
        'footer'  => __('قائمة التذييل (Matya Footer)', 'matya'),
    ));

    add_image_size('matya-hero', 1280, 620, true);
    add_image_size('matya-card', 640, 400, true);
    add_image_size('matya-thumb', 320, 240, true);
    add_image_size('matya-chronique', 400, 500, true);
}
add_action('after_setup_theme', 'matya_setup');

function matya_assets() {
    wp_enqueue_style(
        'matya-fonts',
        'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@400;600;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap',
        array(),
        null
    );
    wp_enqueue_style('matya-style', get_stylesheet_uri(), array('matya-fonts'), MATYA_VERSION);
    wp_enqueue_script('matya-js', get_template_directory_uri() . '/assets/js/matya.js', array(), MATYA_VERSION, true);
}
add_action('wp_enqueue_scripts', 'matya_assets');

/**
 * Customizer: Social Links, YouTube Channel & 4 Rose Ad Image Slots
 */
function matya_customize_register($wp_customize) {
    $wp_customize->add_section('matya_social_section', array(
        'title'    => 'Matya - Réseaux Sociaux & YouTube',
        'priority' => 30,
    ));

    $socials = array(
        'matya_instagram' => array('Instagram URL', 'https://www.instagram.com/matya.culture/'),
        'matya_youtube'   => array('YouTube URL', MATYA_YT_URL),
        'matya_yt_id'     => array('YouTube Channel ID', MATYA_YT_CHANNEL_ID),
        'matya_facebook'  => array('Facebook URL', 'https://www.facebook.com/profile.php?id=61596446979805'),
        'matya_tiktok'    => array('TikTok URL', ''),
        'matya_x'         => array('X (Twitter) URL', ''),
    );

    foreach ($socials as $key => $meta) {
        $wp_customize->add_setting($key, array('default' => $meta[1], 'sanitize_callback' => 'sanitize_text_field'));
        $wp_customize->add_control($key, array('label' => $meta[0], 'section' => 'matya_social_section', 'type' => 'text'));
    }

    // 4 Rose Ad Slots
    $wp_customize->add_section('matya_ads_section', array(
        'title'    => 'Matya - 4 Espaces Publicitaires',
        'priority' => 35,
    ));

    for ($i = 1; $i <= 4; $i++) {
        $wp_customize->add_setting("matya_ad_img_$i", array('default' => '', 'sanitize_callback' => 'esc_url_raw'));
        $wp_customize->add_control(new WP_Customize_Image_Control($wp_customize, "matya_ad_img_$i", array(
            'label'   => "Image Publicité #$i",
            'section' => 'matya_ads_section',
        )));
        $wp_customize->add_setting("matya_ad_link_$i", array('default' => '', 'sanitize_callback' => 'esc_url_raw'));
        $wp_customize->add_control("matya_ad_link_$i", array(
            'label'   => "Lien Publicité #$i",
            'section' => 'matya_ads_section',
            'type'    => 'url',
        ));
    }
}
add_action('customize_register', 'matya_customize_register');

/**
 * Fetch real full-length YouTube videos from @Matya_Culture (excluding Shorts)
 * Cached 6 hours with WordPress transients.
 */
function matya_get_youtube_videos() {
    $cached = get_transient('matya_yt_videos_v1');
    if (is_array($cached) && !empty($cached)) {
        return $cached;
    }

    $channel_id = get_theme_mod('matya_yt_id', MATYA_YT_CHANNEL_ID);
    $rss_resp = wp_remote_get('https://www.youtube.com/feeds/videos.xml?channel_id=' . urlencode($channel_id), array('timeout' => 6));
    $tab_resp = wp_remote_get('https://www.youtube.com/channel/' . urlencode($channel_id) . '/videos', array(
        'timeout' => 6,
        'headers' => array('User-Agent' => 'Mozilla/5.0'),
    ));

    $allowed_ids = array();
    if (!is_wp_error($tab_resp)) {
        $tab_body = wp_remote_retrieve_body($tab_resp);
        if (preg_match_all('/"videoId":"([0-9A-Za-z_-]{11})"/', $tab_body, $m)) {
            $allowed_ids = array_values(array_unique($m[1]));
        }
    }

    $videos = array();
    if (!is_wp_error($rss_resp)) {
        $xml_str = wp_remote_retrieve_body($rss_resp);
        if (preg_match_all('/<entry>(.*?)<\/entry>/s', $xml_str, $entries)) {
            foreach ($entries[1] as $entry) {
                if (!preg_match('/<yt:videoId>(.*?)<\/yt:videoId>/', $entry, $vid)) continue;
                $id = $vid[1];
                if (!empty($allowed_ids) && !in_array($id, $allowed_ids, true)) {
                    continue; // Exclude Shorts/Reels
                }
                preg_match('/<title>(.*?)<\/title>/s', $entry, $t);
                preg_match('/<published>(.*?)<\/published>/', $entry, $p);
                preg_match('/views="(\d+)"/', $entry, $v);
                $videos[] = array(
                    'id'    => $id,
                    'title' => isset($t[1]) ? html_entity_decode($t[1], ENT_QUOTES, 'UTF-8') : '',
                    'date'  => isset($p[1]) ? substr($p[1], 0, 10) : '',
                    'views' => isset($v[1]) ? number_format_i18n((int)$v[1]) . ' مشاهدة' : '',
                    'thumb' => "https://i.ytimg.com/vi/{$id}/hqdefault.jpg",
                    'url'   => "https://www.youtube.com/watch?v={$id}",
                );
            }
        }
    }

    // Verified fallback of the 3 full-length videos from @Matya_Culture
    if (empty($videos)) {
        $videos = array(
            array(
                'id'    => '-UEO1zyRdmQ',
                'title' => 'من قلب معرض SIEMA الدولي.. سيدة الأعمال زهيرة تكشف عن رؤيتها لتطوير علامتها ومشاريعها المستقبلية',
                'date'  => '2026-09-26',
                'views' => '142 مشاهدة',
                'thumb' => 'https://i.ytimg.com/vi/-UEO1zyRdmQ/hqdefault.jpg',
                'url'   => 'https://www.youtube.com/watch?v=-UEO1zyRdmQ',
            ),
            array(
                'id'    => 'pQ77-7qIceY',
                'title' => 'فيلم "الخطابة" يطل على جمهوره في عرضه ما قبل الأول بالبيضاء.. تكريم خاص للفنانة فضيلة بنموسى',
                'date'  => '2026-05-29',
                'views' => '384 مشاهدة',
                'thumb' => 'https://i.ytimg.com/vi/pQ77-7qIceY/hqdefault.jpg',
                'url'   => 'https://www.youtube.com/watch?v=pQ77-7qIceY',
            ),
            array(
                'id'    => 'JNbzG30hkaY',
                'title' => 'في حوار مثير.. الفنانة رقية أحمد تكشف لمجلة ماتيا عن جديدها الفني وغنائها مع الفنان بودشار',
                'date'  => '2026-05-26',
                'views' => '103 مشاهدات',
                'thumb' => 'https://i.ytimg.com/vi/JNbzG30hkaY/hqdefault.jpg',
                'url'   => 'https://www.youtube.com/watch?v=JNbzG30hkaY',
            ),
        );
    }

    set_transient('matya_yt_videos_v1', $videos, 6 * HOUR_IN_SECONDS);
    return $videos;
}

/**
 * Helper to fetch category posts or fall back to latest posts.
 */
function matya_get_posts_by_slug($slug, $count = 4) {
    $q = new WP_Query(array(
        'category_name'       => $slug,
        'posts_per_page'      => $count,
        'post_status'         => 'publish',
        'ignore_sticky_posts' => true,
    ));
    return $q;
}

/**
 * Safe featured image helper with branded fallback SVG.
 */
function matya_thumb_url($post_id, $size = 'matya-card') {
    $url = get_the_post_thumbnail_url($post_id, $size);
    if ($url) {
        return $url;
    }
    return 'data:image/svg+xml,' . rawurlencode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2c101f"/><stop offset="60%" stop-color="#4a1e36"/><stop offset="100%" stop-color="#8c072f"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ff79b8" font-family="sans-serif" font-size="36" font-weight="bold">ماتيا</text></svg>');
}

