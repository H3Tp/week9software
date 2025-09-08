module.exports = async (withDb) => {
  await withDb(async (db) => {
    const items = await db.collection('products').find({}).toArray();
    console.log(JSON.stringify(items, null, 2));
  });
};
