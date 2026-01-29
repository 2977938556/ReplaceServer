/**
 * JWT 认证中间件
 */
const { verifyToken, getTokenFromHeader } = require('../utils/jwt');
const { error } = require('../utils/response');

const auth = (req, res, next) => {
  const token = getTokenFromHeader(req);
  
  if (!token) {
    return error(res, '未提供认证令牌', 401);
  }
  
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return error(res, '无效或已过期的令牌', 401);
  }
  
  // 将用户信息挂载到请求对象
  req.user = decoded;
  next();
};

module.exports = auth;
