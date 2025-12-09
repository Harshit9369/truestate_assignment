const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
const dbName = 'test';
const collectionName = 'sales';

let client;
let db;
let salesCollection;
let isConnected = false;

/**
 * ✅ CONNECT TO DB (NO INDEX CREATION - FREE TIER SAFE)
 */
const connectDB = async () => {
  if (isConnected) {
    console.log('✅ Already connected to MongoDB');
    return salesCollection;
  }

  try {
    client = new MongoClient(uri);
    await client.connect();

    db = client.db(dbName);
    salesCollection = db.collection(collectionName);
    isConnected = true;

    console.log('✅ Connected to MongoDB successfully');
    return salesCollection;

  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
};

/**
 * ✅ DB INIT (CSV DISABLED)
 */
const loadData = async () => {
  try {
    await connectDB();
    console.log('✅ Database initialization complete (CSV auto-loader disabled)');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
};

/**
 * ✅ BUILD QUERY USING **REAL MONGODB FIELD NAMES**
 */
const buildQuery = (filters) => {
  const query = {};

  if (filters?.regions?.length) {
    query["Customer Region"] = { $in: filters.regions };
  }

  if (filters?.genders?.length) {
    query["Gender"] = { $in: filters.genders };
  }

  if (filters?.categories?.length) {
    query["Product Category"] = { $in: filters.categories };
  }

  if (filters?.paymentMethods?.length) {
    query["Payment Method"] = { $in: filters.paymentMethods };
  }

  if (filters?.tags?.length) {
    query["Tags"] = { $regex: filters.tags.join('|'), $options: 'i' };
  }

  if (filters?.ageRange) {
    query["Age"] = {};
    if (filters.ageRange.min !== undefined)
      query["Age"].$gte = Number(filters.ageRange.min);
    if (filters.ageRange.max !== undefined)
      query["Age"].$lte = Number(filters.ageRange.max);
  }

  // ✅ STRING DATE SAFE FILTERING
  if (filters?.dateRange) {
    query["Date"] = {};
    if (filters.dateRange.startDate)
      query["Date"].$gte = filters.dateRange.startDate;
    if (filters.dateRange.endDate)
      query["Date"].$lte = filters.dateRange.endDate;
  }

  return query;
};

/**
 * ✅ PAGINATED DATA FETCH (FREE TIER SAFE)
 */
const getData = async ({ search, filters, sortBy, sortOrder, page = 1, pageSize = 10 }) => {
  try {
    let query = filters ? buildQuery(filters) : {};

    // ✅ SAFE SEARCH
    if (search) {
      const or = [];

      if (!isNaN(search)) {
        or.push({ "Phone Number": Number(search) });
      }

      or.push({ "Customer Name": { $regex: search, $options: 'i' } });

      query.$or = or;
    }

    // ✅ SAFE SORTING
    const sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
    } else {
      sort["Date"] = -1;
    }

    const skip = (page - 1) * pageSize;
    const totalItems = await salesCollection.countDocuments(query);

    const rawData = await salesCollection
      .find(query)
      .sort(sort)
      .skip(skip)
      .limit(pageSize)
      .toArray();

    // ✅ ✅ ✅ THIS IS THE CRITICAL FIX — KEY MAPPING
    const mappedData = rawData.map(item => ({
      transactionId: item["Transaction ID"],
      date: item["Date"],
      customerId: item["Customer ID"],
      customerName: item["Customer Name"],
      phoneNumber: item["Phone Number"],
      gender: item["Gender"],
      age: item["Age"],
      customerRegion: item["Customer Region"],
      productCategory: item["Product Category"],
      quantity: item["Quantity"],
      totalAmount: item["Total Amount"],
      productId: item["Product ID"],
      employeeName: item["Employee Name"]
    }));

    return {
      data: mappedData,   // ✅ frontend now receives correct keys
      totalItems,
      totalPages: Math.ceil(totalItems / pageSize),
      currentPage: page,
      itemsPerPage: pageSize
    };

  } catch (error) {
    console.error('❌ Error fetching data:', error);
    throw error;
  }
};


/**
 * ✅ FILTER OPTIONS (REAL FIELD NAMES)
 */
const getFilterOptions = async () => {
  try {
    const [regions, genders, categories, paymentMethods, ageStats] = await Promise.all([
      salesCollection.distinct("Customer Region"),
      salesCollection.distinct("Gender"),
      salesCollection.distinct("Product Category"),
      salesCollection.distinct("Payment Method"),
      salesCollection.aggregate([
        {
          $group: {
            _id: null,
            minAge: { $min: "$Age" },
            maxAge: { $max: "$Age" }
          }
        }
      ]).toArray()
    ]);

    return {
      regions: regions.filter(Boolean).sort(),
      genders: genders.filter(Boolean).sort(),
      categories: categories.filter(Boolean).sort(),
      paymentMethods: paymentMethods.filter(Boolean).sort(),
      ageRange: {
        min: ageStats[0]?.minAge || 0,
        max: ageStats[0]?.maxAge || 100
      }
    };

  } catch (error) {
    console.error('❌ Error fetching filter options:', error);
    throw error;
  }
};

/**
 * ✅ CORRECT SALES STATISTICS (REAL FIELDS)
 */
const calculateStatistics = async (filters) => {
  try {
    const query = filters ? buildQuery(filters) : {};

    const stats = await salesCollection.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalItems: { $sum: "$Quantity" },
          totalAmount: { $sum: "$Total Amount" },
          totalRecords: { $sum: 1 },
          totalDiscount: {
            $sum: {
              $multiply: [
                "$Price per Unit",
                "$Quantity",
                { $divide: ["$Discount Percentage", 100] }
              ]
            }
          }
        }
      }
    ]).toArray();

    if (!stats.length) {
      return { totalItems: 0, totalAmount: 0, totalDiscount: 0, totalRecords: 0 };
    }

    return {
      totalItems: Math.round(stats[0].totalItems),
      totalAmount: Math.round(stats[0].totalAmount * 100) / 100,
      totalDiscount: Math.round(stats[0].totalDiscount * 100) / 100,
      totalRecords: stats[0].totalRecords
    };

  } catch (error) {
    console.error('❌ Error calculating statistics:', error);
    throw error;
  }
};

/**
 * ✅ CLEAN SHUTDOWN
 */
const closeConnection = async () => {
  if (client) {
    await client.close();
    isConnected = false;
    console.log('MongoDB connection closed');
  }
};

module.exports = {
  loadData,
  getData,
  getFilterOptions,
  calculateStatistics,
  closeConnection
};
