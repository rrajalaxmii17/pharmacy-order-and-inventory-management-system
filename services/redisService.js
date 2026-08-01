const redis = require("../config/redis");

const getCache = async (key) => {
  return await redis.get(key);
};

const setCache = async (key, value) => {
  await redis.set(key, JSON.stringify(value), "EX", 60);
};

module.exports = {
  getCache,
  setCache,
};