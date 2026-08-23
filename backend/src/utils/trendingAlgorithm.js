function trendingScore(blog) {
  const ageHours = Math.max(1, (Date.now() - new Date(blog.createdAt).getTime()) / 36e5);
  return (blog.views * 1 + blog.likes.length * 8 + ageHours < 72 ? 25 : 0) / Math.pow(ageHours + 2, 0.7);
}
module.exports = trendingScore;
