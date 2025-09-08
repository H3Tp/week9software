module.exports = async (withDb) => {
  await withDb(async (db) => {
    const col = db.collection('products');
    const res = await col.deleteOne({ id: 1 });
    console.log('Deleted count:', res.deletedCount);
  });
};
