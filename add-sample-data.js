const mongoose = require('mongoose');

const MONGO_URI = "mongodb+srv://ridakhuraishi_db_user:UnJYPOICLMXkg7lh@cluster0.j1g2utv.mongodb.net/OrganBridge?retryWrites=true&w=majority&appName=Cluster0";

// Define schemas inline
const categorySchema = new mongoose.Schema({
  cName: { type: String, required: true },
  cDescription: { type: String, required: true },
  cStatus: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  pName: { type: String, required: true },
  pDescription: { type: String, required: true },
  pPrice: { type: Number, required: true },
  pQuantity: { type: Number, required: true },
  pStatus: { type: String, required: true },
  pImages: [String],
  pOffer: String,
  pCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'categories' }
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userRole: { type: Number, default: 0 },
  phoneNumber: String
}, { timestamps: true });

// Create models
const Category = mongoose.model("categories", categorySchema);
const Product = mongoose.model("products", productSchema);
const User = mongoose.model("users", userSchema);

// Sample data
const categories = [
  { cName: 'Heart', cDescription: 'Heart organs for transplantation', cStatus: 'Active' },
  { cName: 'Liver', cDescription: 'Liver organs for transplantation', cStatus: 'Active' },
  { cName: 'Kidney', cDescription: 'Kidney organs for transplantation', cStatus: 'Active' },
  { cName: 'Lung', cDescription: 'Lung organs for transplantation', cStatus: 'Active' },
  { cName: 'Pancreas', cDescription: 'Pancreas organs for transplantation', cStatus: 'Active' }
];

const products = [
  {
    pName: 'Healthy Heart Organ',
    pDescription: 'Premium quality heart organ suitable for transplantation. Excellent condition with all tests passed.',
    pPrice: 150000,
    pQuantity: 2,
    pStatus: 'Active',
    pImages: ['heart1.jpg'],
    pOffer: '10% off'
  },
  {
    pName: 'Donor Liver Organ',
    pDescription: 'High-quality liver organ from verified donor. Perfect for transplantation procedures.',
    pPrice: 120000,
    pQuantity: 3,
    pStatus: 'Active',
    pImages: ['liver1.jpg'],
    pOffer: null
  },
  {
    pName: 'Kidney Organ Set',
    pDescription: 'Pair of healthy kidney organs. Ideal for kidney transplantation procedures.',
    pPrice: 80000,
    pQuantity: 5,
    pStatus: 'Active',
    pImages: ['kidney1.jpg'],
    pOffer: '15% off'
  },
  {
    pName: 'Lung Organ Transplant',
    pDescription: 'Healthy lung organ ready for transplantation. All medical tests completed.',
    pPrice: 100000,
    pQuantity: 1,
    pStatus: 'Active',
    pImages: ['lung1.jpg'],
    pOffer: null
  },
  {
    pName: 'Pancreas Organ',
    pDescription: 'Premium pancreas organ for transplantation. Excellent donor history.',
    pPrice: 90000,
    pQuantity: 2,
    pStatus: 'Active',
    pImages: ['pancreas1.jpg'],
    pOffer: '5% off'
  }
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@organease.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    userRole: 1,
    phoneNumber: '1234567890'
  },
  {
    name: 'Test Hospital',
    email: 'hospital@test.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    userRole: 0,
    phoneNumber: '9876543210'
  }
];

async function seedData() {
  try {
    console.log("🔗 Connecting to MongoDB Atlas...");
    
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 10000,
      connectTimeoutMS: 10000
    });

    console.log("✅ Connected to MongoDB OrganBridge database");

    // Add categories
    console.log("📂 Adding categories...");
    let addedCategories = [];
    for (const catData of categories) {
      try {
        const exists = await Category.findOne({ cName: catData.cName }).maxTimeMS(5000);
        if (!exists) {
          const newCat = await Category.create(catData);
          console.log(`✅ Added category: ${newCat.cName}`);
          addedCategories.push(newCat);
        } else {
          console.log(`ℹ️ Category already exists: ${exists.cName}`);
          addedCategories.push(exists);
        }
      } catch (error) {
        console.log(`⚠️ Error with category ${catData.cName}:`, error.message);
      }
    }

    // Add products
    console.log("🏥 Adding products...");
    if (addedCategories.length > 0) {
      for (const prodData of products) {
        try {
          const exists = await Product.findOne({ pName: prodData.pName }).maxTimeMS(5000);
          if (!exists) {
            const newProd = await Product.create({
              ...prodData,
              pCategory: addedCategories[0]._id
            });
            console.log(`✅ Added product: ${newProd.pName}`);
          } else {
            console.log(`ℹ️ Product already exists: ${exists.pName}`);
          }
        } catch (error) {
          console.log(`⚠️ Error with product ${prodData.pName}:`, error.message);
        }
      }
    }

    // Add users
    console.log("👥 Adding users...");
    for (const userData of users) {
      try {
        const exists = await User.findOne({ email: userData.email }).maxTimeMS(5000);
        if (!exists) {
          const newUser = await User.create(userData);
          console.log(`✅ Added user: ${newUser.email}`);
        } else {
          console.log(`ℹ️ User already exists: ${exists.email}`);
        }
      } catch (error) {
        console.log(`⚠️ Error with user ${userData.email}:`, error.message);
      }
    }

    console.log("\n🎉 Data seeding complete!");
    console.log("\n🔑 Test Accounts:");
    console.log("Admin: admin@organease.com / password");
    console.log("User: hospital@test.com / password");
    
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    
  } catch (err) {
    console.error("❌ Error seeding data:", err.message);
    await mongoose.disconnect();
  }
}

seedData(); 