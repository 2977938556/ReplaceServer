/**
 * 统一响应格式
 */
const success = (res, data = null, message = '操作成功', code = 200) => {
  res.json({
    code,
    success: true,
    message,
    data
  });
};

const error = (res, message = '操作失败', code = 400, data = null) => {
  res.json({
    code,
    success: false,
    message,
    data
  });
};

const serverError = (res, message = '服务器错误', code = 500) => {
  res.status(500).json({
    code,
    success: false,
    message
  });
};

const notFound = (res, message = '资源不存在') => {
  res.status(404).json({
    code: 404,
    success: false,
    message
  });
};

module.exports = {
  success,
  error,
  serverError,
  notFound
};
