const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
const mongoose = require('mongoose');
const blogs = require('../src/data/blogs.json');
const uri = 'mongodb+srv://nikhilraj2908_db_user:tsHx1KDY6cmj5joj@cluster0.tv1giow.mongodb.net/nirvaya_db?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(uri).then(async () => {
  for (const b of blogs) {
    await mongoose.connection.collection('blogs').findOneAndUpdate(
      { slug: b.slug },
      { $set: b },
      { upsert: true, returnDocument: 'after' }
    );
  }
  console.log('MongoDB blogs collection updated successfully for all 7 articles!');
  process.exit(0);
}).catch(err => {
  console.error('Mongo sync error:', err.message);
  process.exit(1);
});
