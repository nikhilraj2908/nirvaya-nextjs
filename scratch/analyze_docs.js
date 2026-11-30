const fs = require('fs');
const blogs = JSON.parse(fs.readFileSync('./src/data/blogs.json', 'utf8'));

blogs.forEach(b => {
  console.log('==============================');
  console.log('SLUG:', b.slug);
  console.log('TITLE:', b.title);
  // Extract all h2 and h3
  const h2s = (b.body.match(/<h2[^>]*>(.*?)<\/h2>/g) || []).map(s => s.replace(/<[^>]+>/g, '').trim());
  const h3s = (b.body.match(/<h3[^>]*>(.*?)<\/h3>/g) || []).map(s => s.replace(/<[^>]+>/g, '').trim());
  console.log('H2s:', h2s);
  console.log('H3s:', h3s);
});
