module.exports = function (eleventyConfig) {
  // 画像フォルダをそのままコピーする設定
  eleventyConfig.addPassthroughCopy("src/images");

  // 【追加】作品画像や3Dモデル、CSSなども書き出し対象に含める
  eleventyConfig.addPassthroughCopy("src/works_images");
  eleventyConfig.addPassthroughCopy("src/3Dmodels");
  // もしCSSファイルがsrc直下にあるなら、それも追加が必要です
  // eleventyConfig.addPassthroughCopy("src/style.css");

  // 【追加】src直下の画像も公開フォルダにコピーする指示
  eleventyConfig.addPassthroughCopy("src/main-image.jpg");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    }
  };
};