/**
 * 七牛云上传配置
 */
const qiniu = require('qiniu');
const config = require('./index');

// 初始化七牛云配置
const initQiniuConfig = () => {
  const mac = new qiniu.auth.digest.Mac(
    config.qiniu.accessKey,
    config.qiniu.secretKey
  );
  
  const options = {
    zone: getZone(config.qiniu.zone),
    accessKey: config.qiniu.accessKey,
    secretKey: config.qiniu.secretKey
  };
  
  const formUploader = new qiniu.form_up.FormUploader(options);
  const config_qiniu = new qiniu.conf.Config();
  
  return {
    mac,
    formUploader,
    config_qiniu,
    bucket: config.qiniu.bucket,
    cdnUrl: config.qiniu.cdnUrl
  };
};

// 获取区域
const getZone = (zone) => {
  const zoneMap = {
    'zone0': qiniu.zone.Zone_z0,  // 华东
    'zone1': qiniu.zone.Zone_z1,  // 华北
    'zone2': qiniu.zone.Zone_z2,  // 华南
    'zoneNa0': qiniu.zone.Zone_na0 // 北美
  };
  return zoneMap[zone] || qiniu.zone.Zone_z0;
};

// 上传文件到七牛云
const uploadToQiniu = (filePath, key) => {
  return new Promise((resolve, reject) => {
    const qiniuConfig = initQiniuConfig();
    
    const extra = new qiniu.form_up.PutExtra();
    
    qiniuConfig.formUploader.putFile(
      qiniuConfig.mac,
      qiniuConfig.bucket,
      key,
      filePath,
      extra,
      (err, ret) => {
        if (err) {
          reject(err);
        } else {
          resolve({
            key: ret.key,
            url: `${qiniuConfig.cdnUrl}/${ret.key}`
          });
        }
      }
    );
  });
};

// 生成上传 token
const getUploadToken = () => {
  const qiniuConfig = initQiniuConfig();
  const putPolicy = new qiniu.rs.PutPolicy({
    scope: qiniuConfig.bucket
  });
  
  return putPolicy.uploadToken(qiniuConfig.mac);
};

module.exports = {
  uploadToQiniu,
  getUploadToken,
  initQiniuConfig
};
