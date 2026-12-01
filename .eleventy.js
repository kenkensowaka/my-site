module.exports = function (eleventyConfig) {
  // Collection for works stored under src/works/*.md
  eleventyConfig.addCollection("works", function (collectionApi) {
    // Return works sorted by date descending (newest first)
    return collectionApi.getFilteredByGlob("src/works/*.md").sort(function (a, b) {
      var da = a.date || new Date(0);
      var db = b.date || new Date(0);
      return db - da;
    });
  });

  eleventyConfig.ignores.add("src/works.html");

  // 画像フォルダをそのままコピーする設定
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/diary/diary.css");

  // 作品画像や3Dモデル、CSSなども書き出し対象に含める
  eleventyConfig.addPassthroughCopy("src/works_images");
  eleventyConfig.addPassthroughCopy("src/3Dmodels");
  // もしCSSファイルがsrc直下にあるなら、それも追加が必要です
  // eleventyConfig.addPassthroughCopy("src/style.css");

  // src直下の画像も公開フォルダにコピーする指示
  eleventyConfig.addPassthroughCopy("src/main-image.jpg");

  // Add a simple 'date' filter for Nunjucks templates.
  // Supports the basic format used in templates: "yyyy" -> 4-digit year.
  eleventyConfig.addFilter("date", function (dateObj, format) {
    if (!dateObj) return "";
    let d = dateObj;
    // If a string was passed, try to parse it
    if (typeof d === "string") {
      d = new Date(d);
    }
    if (!(d instanceof Date) || isNaN(d)) return "";
    if (format && format.indexOf("yyyy") !== -1) {
      return String(d.getFullYear());
    }
    // Default: ISO date (YYYY-MM-DD)
    return d.toISOString().slice(0, 10);
  });

  // Provide a simple 'jsonify' filter for templates that expect JSON output
  eleventyConfig.addFilter("jsonify", function (obj) {
    try {
      return JSON.stringify(obj || []);
    } catch (e) {
      return "[]";
    }
  });

  // imageSrc filter: given a slug and optional images array, return the first existing public path.
  // It checks (in order): src/images/works/{slug}/{images[0]}, src/images/works/{slug}.{ext}, src/images/works/{slug}/{lower/upper ext},
  // and falls back to the directory path if nothing is found.
  const fs = require('fs');
  const path = require('path');
  eleventyConfig.addFilter('imageSrc', function (slug, imagesArray) {
    if (!slug) return '';
    const siteImagesRoot = path.join(process.cwd(), 'src', 'images', 'works');

    // Helper to test candidate and produce public path
    function candidateToPublic(relPath) {
      const full = path.join(siteImagesRoot, relPath);
      if (fs.existsSync(full)) return '/images/works/' + relPath.replace(/\\\\/g, '/');
      return null;
    }

    // 1) If images array provided, try slug/<firstImage>
    if (imagesArray && Array.isArray(imagesArray) && imagesArray.length) {
      const cand = slug + '/' + imagesArray[0];
      const found = candidateToPublic(cand);
      if (found) return found;
    }

    // 2) Try common extensions at top-level: .jpg .jpeg .png .JPG .webp
    const exts = ['.jpg', '.jpeg', '.png', '.JPG', '.webp'];
    for (let ext of exts) {
      const cand = slug + ext;
      const found = candidateToPublic(cand);
      if (found) return found;
    }

    // 3) Try directory with 1.jpg fallback
    const cand2 = slug + '/1.jpg';
    const found2 = candidateToPublic(cand2);
    if (found2) return found2;

    // 4) Not found: return a sensible default path (may 404) – keep same pattern as before
    if (imagesArray && Array.isArray(imagesArray) && imagesArray.length) {
      return '/images/works/' + slug + '/' + imagesArray[0];
    }
    return '/images/works/' + slug + '.jpg';
  });

  return {
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_layouts",
      output: "_site"
    }
  };
};