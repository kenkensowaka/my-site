module.exports = function(eleventyConfig) {
  // 画像フォルダをそのままコピーする設定
  eleventyConfig.addPassthroughCopy("src/images");

  return {
    dir: {
      input: "src",
      output: "_site",
      // レイアウトファイルを探す場所を明示的に指定
      includes: "_includes" 
    }
  };
};