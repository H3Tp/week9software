module.exports = async (withDb) => {
  await withDb(async (db) => {
    const col = db.collection('products');
    const res = await col.updateOne(
      { id: 2 },
      { $set: { price: 31.00, units: 58 } }
    );
    console.log('Matched:', res.matchedCount, 'Modified:', res.modifiedCount);
  });
};
