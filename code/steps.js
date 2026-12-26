// 이 페이지에서 내리는 만큼 진행되는 구역: 예시 한 장면
Hold.init([Hold.scene('ex','#scene',[1000,480],[700,720],Road.scene,.85)]);
Promise.all(['500 20px Pretendard','600 20px Pretendard','700 20px Pretendard'].map(f=>document.fonts.load(f,'가1'))).then(Hold.redraw);
