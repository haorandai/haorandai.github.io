/* The footer line in _config.async.yml says "© {year} ...". Fill in the build year, so the
   monthly rebuild on January 1 moves it forward without an edit. */
hexo.extend.filter.register('after_render:html', function (html) {
  return html.replace('© {year}', `© ${new Date().getFullYear()}`);
});
