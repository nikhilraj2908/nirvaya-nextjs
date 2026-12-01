const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
const mongoose = require('mongoose');
const doctors = require('../src/data/doctors.json');
const uri = 'mongodb+srv://nikhilraj2908_db_user:tsHx1KDY6cmj5joj@cluster0.tv1giow.mongodb.net/nirvaya_db?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(uri).then(async () => {
  for (const d of doctors) {
    await mongoose.connection.collection('doctors').updateOne(
      { slug: d.slug },
      { $set: { qualification: d.qualification } }
    );
  }
  console.log('Synced doctors qualification to MongoDB');
  process.exit(0);
}).catch((e) => {
  console.error(e.message);
  process.exit(1);
});
