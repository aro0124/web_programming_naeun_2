
$(document).ready(function () {

    /* ==================================
       01. 기본 변수
    ================================== */

    let humanCount = 0;

    let ghostCount = 0;

    let totalCount = 0;

    let taeheeMode = false;

    let popupOpen = false;

    let currentItem = "";

    let completeShown = false;


    /* ==================================
       02. 소품별 내용 및 글자 연결
    ================================== */

    const information = {

        paper: {

            character: "정태영의 조사 기록",

            title: "가리사니 흥신소",

            text: "1990년대 한국을 배경으로 펼쳐지는 흥신소의 이야기입니다.",

            image: "#text-title"

        },

        award: {

            character: "정태영의 조사 기록",

            title: "2인 협동 추리 게임",

            text: "사람과 귀신, 서로 다른 시선을 가진 두 사람이 단서를 모아 하나의 진실을 추적합니다.",

            image: "#text-genre"

        },

        phone: {

            character: "정태영의 조사 기록",

            title: "흥신소의 의뢰",

            text: "남들이 보지 못하는 진실을 찾습니다.",

            image: "#text-description"

        },

        radio: {

            character: "정태희의 조사 기록",

            title: "GRADUATION EXHIBITION",

            text: "가리사니 흥신소를 졸업전시에서 만나보세요.",

            image: "#text-exhibition-eng"

        },

        drawer: {

            character: "정태희의 조사 기록",

            title: "명지대학교 졸업전시",

            text: "졸업전시에서 가리사니 흥신소를 직접 체험해 보세요.",

            image: "#text-exhibition-korea"

        },

        door: {

            character: "정태희의 조사 기록",

            title: "전시 안내",

            text: "전시 장소와 일정을 확인해 주세요.",

            image: "#text-place-date"

        }

    };


    /* ==================================
       03. 내용창 표시 함수
    ================================== */

    /* 조사 기록 이미지 */

const infoImages = {

    paper: "img/paper_info.png",

    award: "img/award_info.png",

    phone: "img/phone_info.png",

    radio: "img/radio_info.png",

    drawer: "img/drawer_info.png",

    door: "img/door_info.png"

};

/* 조사 기록 팝업 열기 */

function showInfo(id) {

    currentItem = id;

    popupOpen = true;

    $("#popup-image").attr("src", infoImages[id]);

    $("#popup").fadeIn(300);

}


    /* ==================================
       04. 글자 이미지 등장 함수
    ================================== */

    function revealText(id) {

        const textImage = information[id].image;

        $(textImage).addClass("reveal");

    }


    /* ==================================
       05. 조사 진행도 업데이트
    ================================== */

    function updateProgress() {

        totalCount = humanCount + ghostCount;

        $("#progress").text(
            "조사 " + totalCount + " / 6"
        );

        // 태영 조사 완료

        if (humanCount === 3 && taeheeMode === false) {

            $("#sister").addClass("ready");

            $("#guide").text(
                "태희의 사진을 확인해 주세요."
            );

        }

        // 모든 조사 완료

        if (totalCount === 6) {

            $("#guide").text(
                "모든 조사가 완료되었습니다."
            );

        }

    }


    /* ==================================
       06. 태영 소품 인터랙션
    ================================== */

    $(".human").click(function () {

        // 내용창이 열려 있으면 실행하지 않음

        if (popupOpen === true) {

            return;

        }

        // 이미 조사한 소품은 제외

        if ($(this).hasClass("done")) {

            return;

        }

        const id = $(this).attr("id");

        $(this).addClass("done");

        humanCount++;

        updateProgress();

        showInfo(id);

    });


    /* ==================================
       07. 태희 증명사진 인터랙션
    ================================== */

    $("#sister").click(function () {

        if (popupOpen === true) {

            return;

        }

        if (humanCount < 3) {

            return;

        }

        if (taeheeMode === true) {

            return;

        }

        taeheeMode = true;

        // 흑백 사진을 컬러 사진으로 변경

        $(this).attr("src", "img/sister.webp");

        $(this).removeClass("ready");

        $(this).addClass("active");

        // 태희 소품 활성화

        $("#room").addClass("taehee-mode");

        $("#guide").text(
            "민트빛이 나는 물건을 조사해 주세요."
        );

    });


    /* ==================================
       08. 태희 소품 인터랙션
    ================================== */

    $(".ghost").click(function () {

        if (popupOpen === true) {

            return;

        }

        if (taeheeMode === false) {

            return;

        }

        if ($(this).hasClass("done")) {

            return;

        }

        const id = $(this).attr("id");

        $(this).addClass("done");

        ghostCount++;

        updateProgress();


        // 문 인터랙션

        if (id === "door") {

            // 문이 사라지는 동안
            // 다른 소품 클릭 방지

            popupOpen = true;

            setTimeout(function () {

                showInfo(id);

            }, 1200);

        } else {

            showInfo(id);

        }

    });


    /* ==================================
       09. 내용창 닫기
    ================================== */

    $("#popup").click(function () {

        // 중복 실행 방지

        if (currentItem === "") {

            return;

        }

        const closedItem = currentItem;

        currentItem = "";

        // 내용창이 서서히 사라짐

        $("#popup").fadeOut(300, function () {

            // 내용창이 닫힌 후 글자 등장

            revealText(closedItem);

            popupOpen = false;


            // 모든 조사 완료 여부 확인

            if (totalCount === 6 && completeShown === false) {

                completeShown = true;

                // 마지막 글자 등장 이후
                // Steam 버튼 등장

                setTimeout(function () {

                    $("#steam-link").addClass("reveal");

                    $("#steam-link").attr("tabindex", "0");

                    $("#steam-link").attr("aria-hidden", "false");

                    $("#title-area").addClass("finished");

                }, 1800);

            }

        });

    });

});
