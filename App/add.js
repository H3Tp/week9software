module.exports = async (withDb) => {
  await withDb(async (db) => {
    const exists = await db.listCollections({ name: 'products' }).hasNext();
    if (exists) await db.collection('products').drop();

    await db.createCollection('products', {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["id", "name", "description", "price", "units"],
          properties: {
            id: { bsonType: "int" },
            name: { bsonType: "string", maxLength: 50 },
            description: { bsonType: "string", maxLength: 255 },
            price: { bsonType: "double" },
            units: { bsonType: "int" }
          }
        }
      }
    });

    const docs = [
      { id: 1, name: "Keyboard", description: "Compact mechanical keyboard", price: 79.99, units: 25 },
      { id: 2, name: "Mouse", description: "Wireless optical mouse", price: 29.50, units: 60 },
      { id: 3, name: "Monitor", description: "24-inch IPS monitor", price: 189.00, units: 12 }
    ];
    await db.collection('products').insertMany(docs);
    console.log('Seeded 3 products.');
  });
};
