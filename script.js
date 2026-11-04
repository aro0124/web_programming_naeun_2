
// 요소 선택
const poster = document.querySelector(".poster");
const wolf = document.querySelector(".wolf-motion");
const interaction = document.querySelector(".wolf-interaction");

// 움직임 감소 설정
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

// 기본 도약 목표
let mouseX = 300;
let mouseY = -150;

// 마우스가 포스터 안에 있는지 확인
let mouseInside = false;

// 도약 목표가 고정되었는지 확인
let targetLocked = false;

// 마우스 좌표 저장
poster.addEventListener("mousemove", function(event) {

  if (reduceMotion.matches) return;

  mouseInside = true;

  // 원의 기준 위치 계산
  const rect = interaction.getBoundingClientRect();

  const wolfX = rect.left + rect.width / 2;
  const wolfY = rect.top + rect.height / 2;

  // 마우스까지의 실제 거리
  mouseX = event.clientX - wolfX;
  mouseY = event.clientY - wolfY;

  // 도약 중이 아니라면 목표 갱신
  if (!targetLocked) {
    updateTarget();
  }
});

// CSS 변수 갱신
function updateTarget() {
  wolf.style.setProperty("--target-x", mouseX + "px");
  wolf.style.setProperty("--target-y", mouseY + "px");
}

// 애니메이션 진행 상태 확인
function checkAnimation() {

  if (reduceMotion.matches) return;

  const animation = wolf.getAnimations()[0];

  if (!animation) return;

  const currentTime = animation.currentTime;

  if (currentTime === null) return;

  // 4초 애니메이션의 현재 진행률
  const progress = (currentTime % 4000) / 4000;

  // 60% 이후 목표 고정
  if (progress >= 0.6 && !targetLocked) {
    targetLocked = true;
    updateTarget();
  }

  // 새로운 반복이 시작되면 잠금 해제
  if (progress < 0.1 && targetLocked) {
    targetLocked = false;
    updateTarget();
  }

  requestAnimationFrame(checkAnimation);
}

// 마우스가 벗어나면 기본 목표 설정
poster.addEventListener("mouseleave", function() {

  mouseInside = false;
  mouseX = 300;
  mouseY = -150;

  if (!targetLocked) {
    updateTarget();
  }
});

// 움직임 감소 설정 변경
reduceMotion.addEventListener("change", function(event) {

  if (event.matches) {
    wolf.style.setProperty("--target-x", "0px");
    wolf.style.setProperty("--target-y", "0px");
  } else {
    updateTarget();
    requestAnimationFrame(checkAnimation);
  }
});

// 초기 목표 설정
updateTarget();

// 애니메이션 확인 시작
if (!reduceMotion.matches) {
  requestAnimationFrame(checkAnimation);
}

