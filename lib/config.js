const path = require('path');

/**
 * In config keys, dashes of cli flag names are replaced with underscores.
 */
module.exports = {
    /**
     * Optional destination path for the output file (should use `.pdf` extension).
     */
    dest: null,

    /**
     * List of css files to use for styling.
     */
    // stylesheet: [path.resolve(__dirname, '..', 'markdown.css')],
    // On macOS, use the system fonts (no web fonts). Elsewhere, use the high-quality web font set.
    stylesheet: [
        path.resolve(__dirname, '..', 'markdown.css'),
        path.resolve(__dirname, '..', process.platform === 'darwin' ? 'macos-system-fonts.css' : 'high-quality-fonts.css')
    ],

    /**
     * Custom css styles.
     */
    css: '',

    /**
     * List of classes for the body tag.
     */
    body_class: [],

    /**
     * Highlight.js stylesheet to use (without the .css extension).
     *
     * @see https://github.com/isagalaev/highlight.js/tree/master/src/styles
     */
    highlight_style: 'github',

    /**
     * Options for the Marked parser.
     *
     * @see https://marked.js.org/#/USING_ADVANCED.md
     */
    marked_options: {},

    /**
     * If true, generate a single-page PDF with dynamic height.
     */
    onePage: false,

    /**
     * PDF options for Puppeteer.
     *
     * @see https://github.com/GoogleChrome/puppeteer/blob/master/docs/api.md#pagepdfoptions
     */
    pdf_options: {
        printBackground: true,
        format: 'A4',
        margin: {
            top: '20mm',
            right: '20mm',
            bottom: '20mm',
            left: '20mm',
        },
    },

    /**
     * Launch options for Puppeteer.
     *
     * @see https://github.com/GoogleChrome/puppeteer/blob/master/docs/api.md#puppeteerlaunchoptions
     */
    launch_options: {},

    /**
     * Markdown file encoding.
     */
    md_file_encoding: 'utf-8',

    /**
     * If true, generate HTML output instead of PDF output.
     */
    as_html: false,

    /**
     * If true, open chromium with devtools instead of saving the pdf. This is
     * meant for development only, to inspect the rendered HTML.
     */
    devtools: false,
};