<?php
/*
Plugin Name: Accessible Modal Focus
Description: Ensures keyboard focus is set within modals when they open.
Version: 1.0.0
Author: NWC/DISTI/SCML
*/

function accessible_modal_focus_enqueue_scripts() {
    wp_enqueue_script(
        'accessible-modal-focus',
        plugin_dir_url(__FILE__) . 'accessible-modal-focus.js',
        array(),
        '1.0.0',
        true // Enqueue in the footer
    );

    // Pass settings to JavaScript
    wp_localize_script('accessible-modal-focus', 'accessibleModalFocusSettings', array(
        'modalClass' => esc_attr(get_option('accessible_modal_focus_modal_class', 'wp-video-popup-content')), // Default value
        'focusableElement' => esc_attr(get_option('accessible_modal_focus_focusable_element', 'iframe')), // Default value
        'fallbackElement' => esc_attr(get_option('accessible_modal_focus_fallback_element', '.wp-video-popup-close')), // Default value
    ));
}
add_action('wp_enqueue_scripts', 'accessible_modal_focus_enqueue_scripts');


// Admin menu and settings
function accessible_modal_focus_add_admin_menu() {
add_options_page(
    'Accessible Modal Focus Settings',
    'Modal Focus',
    'manage_options',
    'accessible-modal-focus-settings',
    'accessible_modal_focus_settings_page'
);
}
add_action('admin_menu', 'accessible_modal_focus_add_admin_menu');

function accessible_modal_focus_settings_page() {
?>
    <div class="wrap">
        <h2>Accessible Modal Focus Settings</h2>
        <form method="post" action="options.php">
            <?php
            settings_fields('accessible_modal_focus_settings_group');
            do_settings_sections('accessible-modal-focus-settings');
            submit_button();
            ?>
        </form>
    </div>
<?php
}

function accessible_modal_focus_register_settings() {
    register_setting(
        'accessible_modal_focus_settings_group',
        'accessible_modal_focus_modal_class',
        'sanitize_text_field'
    );
    register_setting(
        'accessible_modal_focus_settings_group',
        'accessible_modal_focus_focusable_element',
        'sanitize_text_field'
    );

    register_setting(
        'accessible_modal_focus_settings_group',
        'accessible_modal_focus_fallback_element',
        'sanitize_text_field'
    );

    add_settings_section(
        'accessible_modal_focus_settings_section',
        'Modal Focus Settings',
        'accessible_modal_focus_settings_section_callback',
        'accessible-modal-focus-settings'
    );

    add_settings_field(
        'accessible_modal_focus_modal_class',
        'Modal Class',
        'accessible_modal_focus_modal_class_callback',
        'accessible-modal-focus-settings',
        'accessible_modal_focus_settings_section'
    );

    add_settings_field(
        'accessible_modal_focus_focusable_element',
        'Focusable Element Selector',
        'accessible_modal_focus_focusable_element_callback',
        'accessible-modal-focus-settings',
        'accessible_modal_focus_settings_section'
    );

    add_settings_field(
        'accessible_modal_focus_fallback_element',
        'Fallback Element Selector',
        'accessible_modal_focus_fallback_element_callback',
        'accessible-modal-focus-settings',
        'accessible_modal_focus_settings_section'
    );
}
add_action('admin_init', 'accessible_modal_focus_register_settings');

function accessible_modal_focus_settings_section_callback() {
    echo '<p>Configure the modal class and focusable element.</p>';
}

function accessible_modal_focus_modal_class_callback() {
    $value = esc_attr(get_option('accessible_modal_focus_modal_class', 'wp-video-popup-content'));
    echo '<input type="text" name="accessible_modal_focus_modal_class" value="' . $value . '" />';
}

function accessible_modal_focus_focusable_element_callback() {
    $value = esc_attr(get_option('accessible_modal_focus_focusable_element', 'iframe'));
    echo '<input type="text" name="accessible_modal_focus_focusable_element" value="' . $value . '" />';
}

function accessible_modal_focus_fallback_element_callback() {
    $value = esc_attr(get_option('accessible_modal_focus_fallback_element', '.wp-video-popup-close'));
    echo '<input type="text" name="accessible_modal_focus_fallback_element" value="' . $value . '" />';
}
?>