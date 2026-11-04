
// 포스터와 마우스 반응 요소 선택
const poster = document.querySelector(".poster");
const wolfInteraction = document.querySelector(".wolf-interaction");

// 마우스로 이동할 수 있는 최대 거리
const maxMove = 100;

// 사용자의 움직임 감소 설정 확인
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

// 마우스 이동 이벤트
poster.addEventListener("mousemove", function(event) {

  // 움직임 감소 설정 시 인터랙션 중지
  if (reduceMotion.matches) return;

  // 포스터의 위치와 너비 가져오기
  const rect = poster.getBoundingClientRect();

  // 포스터 내부의 마우스 X좌표
  const mouseX = event.clientX - rect.left;

  // X좌표를 -100 ~ +100 범위로 변환
  let moveX = (mouseX / rect.width) * 200 - 100;

  // 최대 이동 범위 제한
  moveX = Math.max(-maxMove, Math.min(maxMove, moveX));

  // 마우스 반응 요소만 이동
  wolfInteraction.style.transform =
    `translateX(${moveX}px)`;
});

// 마우스가 포스터를 벗어나면 초기화
poster.addEventListener("mouseleave", function() {

  wolfInteraction.style.transform = "translateX(0px)";

});

// 움직임 감소 설정이 변경되면 위치 초기화
reduceMotion.addEventListener("change", function(event) {

  if (event.matches) {
    wolfInteraction.style.transform = "translateX(0px)";
  }

});
