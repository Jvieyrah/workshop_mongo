// Este script roda automaticamente na inicialização
db = db.getSiblingDB('workshop_db');

// Criar coleções
db.createCollection('products');

// _id (UUID)
function generateUUID() {
    return UUID().toString();
}
// name (string)
// category (string)
// price (number)
// available (boolean)
// tags (array de strings)
// variants (array de objetos), onde cada variante possui:
// color (string)
// size (number ou string)
// created_at (date)

db.products.insertMany([
    {
        _id: generateUUID(),
        name: "Air Max Pro Running Shoes",
        category: "Shoes",
        price: 159.99,
        available: true,
        tags: ["running", "sports", "comfortable", "breathable"],
        variants: [
            {
                color: "Black",
                size: 42
            },
            {
                color: "White",
                size: 40
            },
            {
                color: "Red",
                size: 43
            }
        ],
        created_at: new Date()
    },
    {
        _id: generateUUID(),
        name: "Wireless Noise Cancelling Headphones",
        category: "Electronics",
        price: 299.99,
        available: true,
        tags: ["audio", "wireless", "bluetooth", "noise-cancelling"],
        variants: [
            {
                color: "Black",
                size: "Standard"
            },
            {
                color: "Silver",
                size: "Standard"
            }
        ],
        created_at: new Date()
    },
    {
        _id: generateUUID(),
        name: "Casual Leather Sneakers",
        category: "Shoes",
        price: 89.99,
        available: false,
        tags: ["casual", "leather", "fashion"],
        variants: [
            {
                color: "Brown",
                size: 41
            },
            {
                color: "Black",
                size: 42
            },
            {
                color: "Tan",
                size: 40
            }
        ],
        created_at: new Date()
    }
]);

// Criar índices úteis
db.products.createIndex({ category: 1 });
db.products.createIndex({ tags: 1 });
db.products.createIndex({ available: 1 });
db.products.createIndex({ price: 1 });

print("✅ Collection 'products' created successfully!");
print("✅ 3 products inserted with UUID as _id");
print("✅ Indexes created on category, tags, available, and price");

// Mostrar os produtos inseridos
print("\n📦 Inserted Products:");
db.products.find().forEach(printjson);