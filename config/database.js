/**
 * MongoDB 数据库连接配置
 */
const mongoose = require('mongoose');
const config = require('./index');

const connectDB = async () => {
  try {
    // 连接 MongoDB
    await mongoose.connect(config.mongodb.uri, {});
    
    console.log(`✅ MongoDB 连接成功: ${config.mongodb.uri}`);
    
    // 监听连接事件
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB 连接错误:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB 连接断开');
    });
    
  } catch (error) {
    console.error('❌ MongoDB 连接失败:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
