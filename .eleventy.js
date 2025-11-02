
// The export statement makes these settings available to other files in 11ty
module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("styles");

  eleventyConfig.addShortcode("item", function(itemName, itemImageName) {
    return `# ${itemName}
    <img alt="${itemName}" src="/images/${itemImageName}" width="400" />`
  });
};