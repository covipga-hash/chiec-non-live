// Cấu hình Ably cho trang game tĩnh (GitHub Pages).
//
// CHỈ điền key SUBSCRIBE-ONLY ở đây (capability: subscribe trên channel
// "chiec-non-ky-dieu"). Key này ai xem source trang cũng thấy được, nên TUYỆT ĐỐI
// KHÔNG dùng key publish/full ở đây — kẻ khác sẽ publish bình luận giả.
// Key publish chỉ nằm trong .env trên VM (server.js).
//
// Cách điền: thay chuỗi bên dưới bằng key subscribe thật,
// hoặc truyền qua URL: ?ablyKey=<key>&ablyChannel=chiec-non-ky-dieu
window.ABLY_CONFIG = {
  key: 'GVuKBw.izPRNg:DvXB2XuRRz7eUkRg7zzVyIdfISkZB-ngCO15ty5Iokk',
  channel: 'chiec-non-ky-dieu'
};
