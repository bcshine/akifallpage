// ===== 오프닝 애니메이션 관련 함수 =====
function initializeOpeningAnimation() {
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');
    
    // 오프닝 애니메이션 시간 설정 (2.5초)
    const animationDuration = 2500;
    
    // 애니메이션 완료 후 메인 콘텐츠로 전환
    setTimeout(() => {
        // 오프닝 화면 페이드 아웃
        openingScreen.classList.add('fade-out');
        
        // 메인 콘텐츠 표시
        setTimeout(() => {
            mainContent.classList.add('show');
            // 오프닝 화면 완전히 제거
            openingScreen.style.display = 'none';
        }, 500); // 페이드 아웃 시간과 맞춤
        
    }, animationDuration);
}

// 페이지 로드 시 오프닝 애니메이션 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeOpeningAnimation();
});

// 캐러셀 관련 변수들
let currentSlideIndex = 0; // 현재 슬라이드 번호
let slideInterval; // 자동 슬라이드 인터벌
const slides = []; // 슬라이드 배열
const indicators = []; // 인디케이터 배열

// 페이지가 모두 로드된 후 실행되는 함수
document.addEventListener('DOMContentLoaded', function() {
    // 캐러셀 초기화
    initializeCarousel();
    
    // 모바일 메뉴 버튼과 네비게이션 요소 찾기
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navigation = document.querySelector('.navigation');
    const navMenu = document.querySelector('.nav-menu');
    
    // 예약하기 버튼 찾기
    const reservationBtn = document.querySelector('.reservation-btn');
    
    // 모바일 메뉴 버튼 클릭 이벤트
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // 네비게이션 메뉴 보이기/숨기기 토글
            toggleMobileMenu();
        });
    }
    
    // 예약하기 버튼 클릭 이벤트
    if (reservationBtn) {
        reservationBtn.addEventListener('click', function() {
            // 예약 페이지로 이동하거나 전화걸기 기능
            handleReservation();
        });
    }
    
    // 메뉴 링크 클릭 시 부드러운 스크롤 효과
    const menuLinks = document.querySelectorAll('.nav-menu a');
    menuLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // 기본 링크 동작 막기
            e.preventDefault();
            
            // 링크의 href 속성에서 섹션 ID 가져오기
            const targetId = this.getAttribute('href');
            
            // 해당 섹션으로 부드럽게 스크롤
            smoothScrollToSection(targetId);
            
            // 모바일에서 메뉴 클릭 시 메뉴 닫기
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
        });
    });
    
    // 윈도우 크기 변경 시 모바일 메뉴 상태 초기화
    window.addEventListener('resize', function() {
        // 화면이 태블릿 크기보다 커지면 모바일 메뉴 숨기기
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
});

// 모바일 메뉴 토글 함수
function toggleMobileMenu() {
    const navigation = document.querySelector('.navigation');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    // 현재 메뉴가 열려있는지 확인
    const isMenuOpen = navigation.style.display === 'block';
    
    if (isMenuOpen) {
        // 메뉴 닫기
        closeMobileMenu();
    } else {
        // 메뉴 열기
        openMobileMenu();
    }
}

// 모바일 메뉴 열기 함수
function openMobileMenu() {
    const navigation = document.querySelector('.navigation');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    // 네비게이션 메뉴 보이기
    navigation.style.display = 'block';
    navigation.style.position = 'absolute';
    navigation.style.top = '100%';
    navigation.style.left = '0';
    navigation.style.right = '0';
    navigation.style.backgroundColor = 'white';
    navigation.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    navigation.style.padding = '20px';
    
    // 메뉴 리스트를 세로로 배치
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.flexDirection = 'column';
    navMenu.style.gap = '15px';
    
    // 햄버거 버튼을 X 모양으로 변경
    mobileMenuBtn.classList.add('active');
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
}

// 모바일 메뉴 닫기 함수
function closeMobileMenu() {
    const navigation = document.querySelector('.navigation');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    // 네비게이션 메뉴 숨기기
    navigation.style.display = 'none';
    
    // 스타일 초기화
    navMenu.style.flexDirection = '';
    navMenu.style.gap = '';
    
    // 햄버거 버튼 원래 모양으로 복원
    mobileMenuBtn.classList.remove('active');
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
}

// 부드러운 스크롤 함수
function smoothScrollToSection(targetId) {
    // targetId에서 # 제거
    const sectionId = targetId.replace('#', '');
    
    // 해당 ID를 가진 요소 찾기
    const targetSection = document.getElementById(sectionId);
    
    if (targetSection) {
        // 헤더 높이만큼 오프셋 계산
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;
        
        // 부드럽게 스크롤
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    } else {
        // 해당 섹션이 없으면 콘솔에 메시지 출력
        console.log('섹션을 찾을 수 없습니다: ' + sectionId);
    }
}

// 예약하기 버튼 클릭 처리 함수
function handleReservation() {
    // 예약 전화번호나 예약 페이지 URL을 여기에 설정
    const phoneNumber = 'tel:043-123-4567'; // 실제 전화번호로 변경 필요
    const reservationUrl = '#reservation'; // 실제 예약 페이지 URL로 변경 필요
    
    // 사용자에게 예약 방법 선택하도록 알림
    const userChoice = confirm('예약하시겠습니까?\n확인: 전화 연결\n취소: 예약 페이지 이동');
    
    if (userChoice) {
        // 전화 연결
        window.location.href = phoneNumber;
    } else {
        // 예약 페이지로 이동
        window.location.href = reservationUrl;
    }
}

// 스크롤 시 헤더 스타일 변경 (선택사항)
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    // 스크롤이 50px 이상 내려가면 헤더에 그림자 효과 강화
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// 캐러셀 초기화 함수
function initializeCarousel() {
    // 모든 슬라이드 요소 찾기
    const slideElements = document.querySelectorAll('.slide');
    const indicatorElements = document.querySelectorAll('.indicator');
    
    // 슬라이드가 없으면 함수 종료
    if (slideElements.length === 0) {
        console.log('슬라이드를 찾을 수 없습니다.');
        return;
    }
    
    // 슬라이드 배열에 추가
    slideElements.forEach(slide => {
        slides.push(slide);
        // 각 슬라이드의 배경 이미지 설정
        const bgImage = slide.getAttribute('data-bg');
        if (bgImage) {
            slide.style.backgroundImage = `url('${bgImage}')`;
        }
    });
    
    // 인디케이터 배열에 추가
    indicatorElements.forEach(indicator => {
        indicators.push(indicator);
    });
    
    // 첫 번째 슬라이드 활성화
    showSlide(0);
    
    // 자동 슬라이드 시작 (5초마다)
    startAutoSlide();
    
    console.log('캐러셀이 초기화되었습니다. 총 ' + slides.length + '개의 슬라이드');
}

// 특정 슬라이드 보여주기 함수
function showSlide(index) {
    // 모든 슬라이드 숨기기
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // 모든 인디케이터 비활성화
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    
    // 현재 슬라이드 인덱스 업데이트
    currentSlideIndex = index;
    
    // 현재 슬라이드 활성화
    if (slides[currentSlideIndex]) {
        slides[currentSlideIndex].classList.add('active');
    }
    
    // 현재 인디케이터 활성화
    if (indicators[currentSlideIndex]) {
        indicators[currentSlideIndex].classList.add('active');
    }
}

// 슬라이드 변경 함수 (화살표 버튼용)
function changeSlide(direction) {
    // 자동 슬라이드 일시 정지
    stopAutoSlide();
    
    // 새로운 슬라이드 인덱스 계산
    let newIndex = currentSlideIndex + direction;
    
    // 인덱스 범위 체크
    if (newIndex >= slides.length) {
        newIndex = 0; // 마지막 슬라이드 이후 첫 번째로
    } else if (newIndex < 0) {
        newIndex = slides.length - 1; // 첫 번째 슬라이드 이전 마지막으로
    }
    
    // 슬라이드 변경
    showSlide(newIndex);
    
    // 3초 후 자동 슬라이드 재시작
    setTimeout(startAutoSlide, 3000);
}

// 특정 슬라이드로 이동 함수 (인디케이터용)
function currentSlide(slideNumber) {
    // 자동 슬라이드 일시 정지
    stopAutoSlide();
    
    // 슬라이드 변경 (slideNumber는 1부터 시작하므로 -1)
    showSlide(slideNumber - 1);
    
    // 3초 후 자동 슬라이드 재시작
    setTimeout(startAutoSlide, 3000);
}

// 자동 슬라이드 시작 함수
function startAutoSlide() {
    // 기존 인터벌 정리
    stopAutoSlide();
    
    // 5초마다 다음 슬라이드로 이동
    slideInterval = setInterval(function() {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= slides.length) {
            nextIndex = 0; // 마지막 슬라이드 이후 첫 번째로 순환
        }
        showSlide(nextIndex);
    }, 5000);
}

// 자동 슬라이드 정지 함수
function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

// 마우스가 캐러셀 위에 있을 때 자동 슬라이드 일시 정지
document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        // 마우스가 히어로 섹션에 들어갔을 때
        heroSection.addEventListener('mouseenter', function() {
            stopAutoSlide();
        });
        
        // 마우스가 히어로 섹션에서 나갔을 때
        heroSection.addEventListener('mouseleave', function() {
            startAutoSlide();
        });
    }
    
    // 오마카세 더보기 버튼 기능 초기화
    initializeOmakaseToggle();
    
    // 프리미엄 오마카세 더보기 버튼 기능 초기화
    initializePremiumOmakaseToggle();
    
    // 점심특선 더보기 버튼 기능 초기화
    initializeLunchToggle();
    
    // 단품 메뉴 더보기/닫기 기능 초기화
    initializeAlacarteToggle();
    
    // 기념일 서비스 더보기/닫기 기능 초기화
    initializeAnniversaryToggle();
});

// ===== 오마카세 더보기/닫기 기능 =====

/**
 * 오마카세 더보기/닫기 버튼 기능을 초기화하는 함수
 * 모든 더보기 버튼에 클릭 이벤트를 추가합니다
 */
function initializeOmakaseToggle() {
    // 모든 더보기 버튼 찾기
    const moreButtons = document.querySelectorAll('.omakase-card .more-btn');
    
    // 각 버튼에 클릭 이벤트 추가
    moreButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // 버튼의 data-target 속성에서 대상 요소 ID 가져오기
            const targetId = this.getAttribute('data-target');
            
            // 해당 코스 상세 정보 요소 찾기
            const courseDetails = document.getElementById(targetId);
            
            // 더보기/닫기 토글 실행
            toggleCourseDetails(this, courseDetails);
        });
    });
}

/**
 * 프리미엄 오마카세 더보기/닫기 버튼 기능을 초기화하는 함수
 * 프리미엄 오마카세 더보기 버튼에 클릭 이벤트를 추가합니다
 */
function initializePremiumOmakaseToggle() {
    // 모든 프리미엄 오마카세 더보기 버튼 찾기
    const premiumMoreButtons = document.querySelectorAll('.premium-omakase-card .more-btn');
    
    // 각 버튼에 클릭 이벤트 추가
    premiumMoreButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const courseDetails = document.getElementById(targetId);
            
            if (courseDetails) {
                togglePremiumCourseDetails(this, courseDetails);
            }
        });
    });
}

/**
 * 코스 상세 정보를 보여주거나 숨기는 토글 함수
 * @param {HTMLElement} button - 클릭된 더보기 버튼
 * @param {HTMLElement} courseDetails - 토글할 코스 상세 정보 요소
 */
function toggleCourseDetails(button, courseDetails) {
    // 코스 상세 정보가 존재하지 않으면 함수 종료
    if (!courseDetails) {
        console.error('코스 상세 정보를 찾을 수 없습니다.');
        return;
    }
    
    // 버튼 내부의 텍스트와 아이콘 요소 찾기
    const btnText = button.querySelector('.btn-text');
    const btnIcon = button.querySelector('.btn-icon');
    
    // 현재 상세 정보가 표시되어 있는지 확인
    const isCurrentlyShown = courseDetails.classList.contains('show');
    
    if (isCurrentlyShown) {
        // 현재 표시 중이면 숨기기
        hideCourseDetails(button, courseDetails, btnText, btnIcon);
    } else {
        // 현재 숨겨져 있으면 표시하기
        showCourseDetails(button, courseDetails, btnText, btnIcon);
    }
}

/**
 * 코스 상세 정보를 표시하는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function showCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 표시
    courseDetails.classList.add('show');
    
    // 버튼 상태를 활성화로 변경
    button.classList.add('active');
    
    // 버튼 텍스트를 '닫기'로 변경
    if (btnText) {
        btnText.textContent = '닫기';
    }
    
    // 아이콘을 위쪽 화살표로 변경 (CSS에서 회전 처리)
    if (btnIcon) {
        btnIcon.textContent = '▲';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'true');
    courseDetails.setAttribute('aria-hidden', 'false');
}

/**
 * 코스 상세 정보를 숨기는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function hideCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 숨기기
    courseDetails.classList.remove('show');
    
    // 버튼 상태를 비활성화로 변경
    button.classList.remove('active');
    
    // 버튼 텍스트를 '더보기'로 변경
    if (btnText) {
        btnText.textContent = '더보기';
    }
    
    // 아이콘을 아래쪽 화살표로 변경
    if (btnIcon) {
        btnIcon.textContent = '▼';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'false');
    courseDetails.setAttribute('aria-hidden', 'true');
}

/**
 * 프리미엄 오마카세 코스 상세 정보를 보여주거나 숨기는 토글 함수
 * @param {HTMLElement} button - 클릭된 더보기 버튼
 * @param {HTMLElement} courseDetails - 토글할 코스 상세 정보 요소
 */
function togglePremiumCourseDetails(button, courseDetails) {
    // 코스 상세 정보가 존재하지 않으면 함수 종료
    if (!courseDetails) {
        console.error('프리미엄 코스 상세 정보를 찾을 수 없습니다.');
        return;
    }
    
    // 버튼 내부의 텍스트와 아이콘 요소 찾기
    const btnText = button.querySelector('.btn-text');
    const btnIcon = button.querySelector('.btn-icon');
    
    // 현재 상세 정보가 표시되어 있는지 확인
    const isCurrentlyShown = courseDetails.classList.contains('show');
    
    if (isCurrentlyShown) {
        // 현재 표시 중이면 숨기기
        hidePremiumCourseDetails(button, courseDetails, btnText, btnIcon);
    } else {
        // 현재 숨겨져 있으면 표시하기
        showPremiumCourseDetails(button, courseDetails, btnText, btnIcon);
    }
}

/**
 * 프리미엄 오마카세 코스 상세 정보를 표시하는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function showPremiumCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 표시
    courseDetails.classList.add('show');
    
    // 버튼 상태를 활성화로 변경
    button.classList.add('active');
    
    // 버튼 텍스트를 '닫기'로 변경
    if (btnText) {
        btnText.textContent = '닫기';
    }
    
    // 아이콘을 위쪽 화살표로 변경 (CSS에서 회전 처리)
    if (btnIcon) {
        btnIcon.textContent = '▲';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'true');
    courseDetails.setAttribute('aria-hidden', 'false');
}

/**
 * 프리미엄 오마카세 코스 상세 정보를 숨기는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function hidePremiumCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 숨기기
    courseDetails.classList.remove('show');
    
    // 버튼 상태를 비활성화로 변경
    button.classList.remove('active');
    
    // 버튼 텍스트를 '더보기'로 변경
    if (btnText) {
        btnText.textContent = '더보기';
    }
    
    // 아이콘을 아래쪽 화살표로 변경
    if (btnIcon) {
        btnIcon.textContent = '▼';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'false');
    courseDetails.setAttribute('aria-hidden', 'true');
}

/**
 * 점심특선 더보기/닫기 버튼 기능을 초기화하는 함수
 * 점심특선 더보기 버튼에 클릭 이벤트를 추가합니다
 */
function initializeLunchToggle() {
    // 모든 점심특선 더보기 버튼 찾기
    const lunchMoreButtons = document.querySelectorAll('.lunch-card .more-btn');
    
    // 각 버튼에 클릭 이벤트 추가
    lunchMoreButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const courseDetails = document.getElementById(targetId);
            
            if (courseDetails) {
                toggleLunchCourseDetails(this, courseDetails);
            }
        });
    });
}

/**
 * 단품 메뉴 더보기/닫기 버튼 기능을 초기화하는 함수
 * 단품 메뉴 더보기 버튼에 클릭 이벤트를 추가합니다
 */
function initializeAlacarteToggle() {
    // 모든 단품 메뉴 더보기 버튼 찾기
    const alacarteMoreButtons = document.querySelectorAll('.alacarte-card .more-btn');
    
    // 각 버튼에 클릭 이벤트 추가
    alacarteMoreButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const courseDetails = document.getElementById(targetId);
            
            if (courseDetails) {
                toggleAlacarteCourseDetails(this, courseDetails);
            }
        });
    });
}

/**
 * 기념일 서비스 더보기/닫기 버튼 기능을 초기화하는 함수
 * 기념일 서비스 더보기 버튼에 클릭 이벤트를 추가합니다
 */
function initializeAnniversaryToggle() {
    // 모든 기념일 서비스 더보기 버튼 찾기
    const anniversaryMoreButtons = document.querySelectorAll('.anniversary-card .more-btn');
    
    // 각 버튼에 클릭 이벤트 추가
    anniversaryMoreButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const serviceDetails = document.getElementById(targetId);
            
            if (serviceDetails) {
                toggleAnniversaryServiceDetails(this, serviceDetails);
            }
        });
    });
}

/**
 * 점심특선 코스 상세 정보를 보여주거나 숨기는 토글 함수
 * @param {HTMLElement} button - 클릭된 더보기 버튼
 * @param {HTMLElement} courseDetails - 토글할 코스 상세 정보 요소
 */
function toggleLunchCourseDetails(button, courseDetails) {
    // 코스 상세 정보가 존재하지 않으면 함수 종료
    if (!courseDetails) {
        console.error('점심특선 코스 상세 정보를 찾을 수 없습니다.');
        return;
    }
    
    // 버튼 내부의 텍스트와 아이콘 요소 찾기
    const btnText = button.querySelector('.btn-text');
    const btnIcon = button.querySelector('.btn-icon');
    
    // 현재 상세 정보가 표시되어 있는지 확인
    const isCurrentlyShown = courseDetails.classList.contains('show');
    
    if (isCurrentlyShown) {
        // 현재 표시 중이면 숨기기
        hideLunchCourseDetails(button, courseDetails, btnText, btnIcon);
    } else {
        // 현재 숨겨져 있으면 표시하기
        showLunchCourseDetails(button, courseDetails, btnText, btnIcon);
    }
}

/**
 * 단품 메뉴 상세 정보를 보여주거나 숨기는 토글 함수
 * @param {HTMLElement} button - 클릭된 더보기 버튼
 * @param {HTMLElement} courseDetails - 토글할 상세 정보 요소
 */
function toggleAlacarteCourseDetails(button, courseDetails) {
    // 상세 정보가 존재하지 않으면 함수 종료
    if (!courseDetails) {
        console.error('단품 메뉴 상세 정보를 찾을 수 없습니다.');
        return;
    }
    
    // 버튼 내부의 텍스트와 아이콘 요소 찾기
    const btnText = button.querySelector('.btn-text');
    const btnIcon = button.querySelector('.btn-icon');
    
    // 현재 상세 정보가 표시되어 있는지 확인
    const isCurrentlyShown = courseDetails.classList.contains('show');
    
    if (isCurrentlyShown) {
        // 현재 표시 중이면 숨기기
        hideAlacarteCourseDetails(button, courseDetails, btnText, btnIcon);
    } else {
        // 현재 숨겨져 있으면 표시하기
        showAlacarteCourseDetails(button, courseDetails, btnText, btnIcon);
    }
}

/**
 * 점심특선 코스 상세 정보를 표시하는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function showLunchCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 표시
    courseDetails.classList.add('show');
    
    // 버튼 상태를 활성화로 변경
    button.classList.add('active');
    
    // 버튼 텍스트를 '닫기'로 변경
    if (btnText) {
        btnText.textContent = '닫기';
    }
    
    // 아이콘을 위쪽 화살표로 변경 (CSS에서 회전 처리)
    if (btnIcon) {
        btnIcon.textContent = '▲';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'true');
    courseDetails.setAttribute('aria-hidden', 'false');
}

/**
 * 점심특선 코스 상세 정보를 숨기는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 코스 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function hideLunchCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 숨기기
    courseDetails.classList.remove('show');
    
    // 버튼 상태를 비활성화로 변경
    button.classList.remove('active');
    
    // 버튼 텍스트를 '더보기'로 변경
    if (btnText) {
        btnText.textContent = '더보기';
    }
    
    // 아이콘을 아래쪽 화살표로 변경
    if (btnIcon) {
        btnIcon.textContent = '▼';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'false');
    courseDetails.setAttribute('aria-hidden', 'true');
}

/**
 * 단품 메뉴 상세 정보를 표시하는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function showAlacarteCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 표시
    courseDetails.classList.add('show');
    
    // 버튼 상태를 활성화로 변경
    button.classList.add('active');
    
    // 버튼 텍스트를 '닫기'로 변경
    if (btnText) {
        btnText.textContent = '닫기';
    }
    
    // 아이콘을 위쪽 화살표로 변경 (CSS에서 회전 처리)
    if (btnIcon) {
        btnIcon.textContent = '▲';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'true');
    courseDetails.setAttribute('aria-hidden', 'false');
}

/**
 * 단품 메뉴 상세 정보를 숨기는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} courseDetails - 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function hideAlacarteCourseDetails(button, courseDetails, btnText, btnIcon) {
    // 상세 정보 숨기기
    courseDetails.classList.remove('show');
    
    // 버튼 상태를 비활성화로 변경
    button.classList.remove('active');
    
    // 버튼 텍스트를 '더보기'로 변경
    if (btnText) {
        btnText.textContent = '더보기';
    }
    
    // 아이콘을 아래쪽 화살표로 변경
    if (btnIcon) {
        btnIcon.textContent = '▼';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'false');
    courseDetails.setAttribute('aria-hidden', 'true');
}

/**
 * 기념일 서비스 상세 정보를 보여주거나 숨기는 토글 함수
 * @param {HTMLElement} button - 클릭된 더보기 버튼
 * @param {HTMLElement} serviceDetails - 토글할 상세 정보 요소
 */
function toggleAnniversaryServiceDetails(button, serviceDetails) {
    // 상세 정보가 존재하지 않으면 함수 종료
    if (!serviceDetails) {
        console.error('기념일 서비스 상세 정보를 찾을 수 없습니다.');
        return;
    }
    
    // 버튼 내부의 텍스트와 아이콘 요소 찾기
    const btnText = button.querySelector('.btn-text');
    const btnIcon = button.querySelector('.btn-icon');
    
    // 현재 상세 정보가 표시되어 있는지 확인
    const isCurrentlyShown = serviceDetails.classList.contains('show');
    
    if (isCurrentlyShown) {
        // 현재 표시 중이면 숨기기
        hideAnniversaryServiceDetails(button, serviceDetails, btnText, btnIcon);
    } else {
        // 현재 숨겨져 있으면 표시하기
        showAnniversaryServiceDetails(button, serviceDetails, btnText, btnIcon);
    }
}

/**
 * 기념일 서비스 상세 정보를 표시하는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} serviceDetails - 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function showAnniversaryServiceDetails(button, serviceDetails, btnText, btnIcon) {
    // 상세 정보 표시
    serviceDetails.classList.add('show');
    
    // 버튼 상태를 활성화로 변경
    button.classList.add('active');
    
    // 버튼 텍스트를 '닫기'로 변경
    if (btnText) {
        btnText.textContent = '닫기';
    }
    
    // 아이콘을 위쪽 화살표로 변경 (CSS에서 회전 처리)
    if (btnIcon) {
        btnIcon.textContent = '▲';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'true');
    serviceDetails.setAttribute('aria-hidden', 'false');
}

/**
 * 기념일 서비스 상세 정보를 숨기는 함수
 * @param {HTMLElement} button - 더보기 버튼
 * @param {HTMLElement} serviceDetails - 상세 정보 요소
 * @param {HTMLElement} btnText - 버튼 텍스트 요소
 * @param {HTMLElement} btnIcon - 버튼 아이콘 요소
 */
function hideAnniversaryServiceDetails(button, serviceDetails, btnText, btnIcon) {
    // 상세 정보 숨기기
    serviceDetails.classList.remove('show');
    
    // 버튼 상태를 비활성화로 변경
    button.classList.remove('active');
    
    // 버튼 텍스트를 '더보기'로 변경
    if (btnText) {
        btnText.textContent = '더보기';
    }
    
    // 아이콘을 아래쪽 화살표로 변경
    if (btnIcon) {
        btnIcon.textContent = '▼';
    }
    
    // 접근성을 위한 aria 속성 업데이트
    button.setAttribute('aria-expanded', 'false');
    serviceDetails.setAttribute('aria-hidden', 'true');
}

/**
 * 모든 코스 상세 정보를 닫는 함수 (필요시 사용)
 * 다른 카드를 열 때 기존에 열린 카드들을 닫고 싶을 때 사용할 수 있습니다
 */
function closeAllCourseDetails() {
    // 기본 오마카세 섹션
    const allButtons = document.querySelectorAll('.omakase-card .more-btn.active');
    const allDetails = document.querySelectorAll('.omakase-card .course-details.show');
    
    // 모든 활성화된 버튼들을 비활성화
    allButtons.forEach(function(button) {
        const btnText = button.querySelector('.btn-text');
        const btnIcon = button.querySelector('.btn-icon');
        
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        
        if (btnText) btnText.textContent = '더보기';
        if (btnIcon) btnIcon.textContent = '▼';
    });
    
    // 모든 상세 정보 숨기기
    allDetails.forEach(function(details) {
        details.classList.remove('show');
        details.setAttribute('aria-hidden', 'true');
    });
    
    // 프리미엄 오마카세 섹션
    const allPremiumButtons = document.querySelectorAll('.premium-omakase-card .more-btn.active');
    const allPremiumDetails = document.querySelectorAll('.premium-omakase-card .course-details.show');
    
    // 모든 프리미엄 활성화된 버튼들을 비활성화
    allPremiumButtons.forEach(function(button) {
        const btnText = button.querySelector('.btn-text');
        const btnIcon = button.querySelector('.btn-icon');
        
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        
        if (btnText) btnText.textContent = '더보기';
        if (btnIcon) btnIcon.textContent = '▼';
    });
    
    // 모든 프리미엄 상세 정보 숨기기
    allPremiumDetails.forEach(function(details) {
        details.classList.remove('show');
        details.setAttribute('aria-hidden', 'true');
    });
    
    // 점심특선 섹션
    const allLunchButtons = document.querySelectorAll('.lunch-card .more-btn.active');
    const allLunchDetails = document.querySelectorAll('.lunch-card .course-details.show');
    
    // 모든 점심특선 활성화된 버튼들을 비활성화
    allLunchButtons.forEach(function(button) {
        const btnText = button.querySelector('.btn-text');
        const btnIcon = button.querySelector('.btn-icon');
        
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        
        if (btnText) btnText.textContent = '더보기';
        if (btnIcon) btnIcon.textContent = '▼';
    });
    
    // 모든 점심특선 상세 정보 숨기기
    allLunchDetails.forEach(function(details) {
        details.classList.remove('show');
        details.setAttribute('aria-hidden', 'true');
    });
    
    // 단품 메뉴 섹션
    const allAlacarteButtons = document.querySelectorAll('.alacarte-card .more-btn.active');
    const allAlacarteDetails = document.querySelectorAll('.alacarte-card .course-details.show');
    
    // 모든 단품 메뉴 활성화된 버튼들을 비활성화
    allAlacarteButtons.forEach(function(button) {
        const btnText = button.querySelector('.btn-text');
        const btnIcon = button.querySelector('.btn-icon');
        
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        
        if (btnText) btnText.textContent = '더보기';
        if (btnIcon) btnIcon.textContent = '▼';
    });
    
    // 모든 단품 메뉴 상세 정보 숨기기
    allAlacarteDetails.forEach(function(details) {
        details.classList.remove('show');
        details.setAttribute('aria-hidden', 'true');
    });
    
    // 기념일 서비스 섹션
    const allAnniversaryButtons = document.querySelectorAll('.anniversary-card .more-btn.active');
    const allAnniversaryDetails = document.querySelectorAll('.anniversary-card .service-details.show');
    
    // 모든 기념일 서비스 활성화된 버튼들을 비활성화
    allAnniversaryButtons.forEach(function(button) {
        const btnText = button.querySelector('.btn-text');
        const btnIcon = button.querySelector('.btn-icon');
        
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        
        if (btnText) btnText.textContent = '더보기';
        if (btnIcon) btnIcon.textContent = '▼';
    });
    
    // 모든 기념일 서비스 상세 정보 숨기기
    allAnniversaryDetails.forEach(function(details) {
        details.classList.remove('show');
        details.setAttribute('aria-hidden', 'true');
    });
}

// CEO 인사말 더보기/닫기 기능 초기화
function initializeCeoMessage() {
    const moreBtn = document.getElementById('ceoMoreBtn');
    const closeBtn = document.getElementById('ceoCloseBtn');
    const previewText = document.querySelector('.ceo-preview');
    const fullText = document.getElementById('ceoFullText');
    
    // 더보기 버튼 클릭 이벤트
    if (moreBtn) {
        moreBtn.addEventListener('click', function() {
            showCeoFullMessage();
        });
    }
    
    // 닫기 버튼 클릭 이벤트
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            hideCeoFullMessage();
        });
    }
}

// CEO 인사말 전체 메시지 보기
function showCeoFullMessage() {
    const moreBtn = document.getElementById('ceoMoreBtn');
    const previewText = document.querySelector('.ceo-preview');
    const fullText = document.getElementById('ceoFullText');
    
    if (previewText && fullText && moreBtn) {
        // 미리보기 텍스트와 더보기 버튼 숨기기
        previewText.style.display = 'none';
        moreBtn.style.display = 'none';
        
        // 전체 텍스트 보이기
        fullText.classList.add('show');
        fullText.style.display = 'block';
        
        // 부드러운 스크롤로 CEO 섹션으로 이동
        const ceoSection = document.getElementById('ceo-message');
        if (ceoSection) {
            ceoSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }
}

// CEO 인사말 전체 메시지 숨기기
function hideCeoFullMessage() {
    const moreBtn = document.getElementById('ceoMoreBtn');
    const previewText = document.querySelector('.ceo-preview');
    const fullText = document.getElementById('ceoFullText');
    
    if (previewText && fullText && moreBtn) {
        // 전체 텍스트 숨기기
        fullText.classList.remove('show');
        fullText.style.display = 'none';
        
        // 미리보기 텍스트와 더보기 버튼 보이기
        previewText.style.display = 'block';
        moreBtn.style.display = 'inline-flex';
        
        // 부드러운 스크롤로 CEO 섹션으로 이동
        const ceoSection = document.getElementById('ceo-message');
        if (ceoSection) {
            ceoSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }
}

// Q&A 토글 기능 초기화
function initializeQAToggle() {
    const qaQuestions = document.querySelectorAll('.qa-question');
    
    qaQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const answer = document.getElementById(targetId);
            const toggle = this.querySelector('.qa-toggle');
            
            // 현재 질문이 활성화되어 있는지 확인
            const isActive = this.classList.contains('active');
            
            // 모든 Q&A 아이템 닫기
            closeAllQAItems();
            
            // 현재 클릭한 아이템이 비활성화 상태였다면 열기
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
                
                // 부드러운 스크롤 효과
                setTimeout(() => {
                    this.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }, 100);
            }
        });
    });
}

// 모든 Q&A 아이템 닫기
function closeAllQAItems() {
    const qaQuestions = document.querySelectorAll('.qa-question');
    const qaAnswers = document.querySelectorAll('.qa-answer');
    
    qaQuestions.forEach(question => {
        question.classList.remove('active');
    });
    
    qaAnswers.forEach(answer => {
        answer.classList.remove('active');
    });
}

// DOMContentLoaded 이벤트에 CEO 인사말과 Q&A 초기화 추가
document.addEventListener('DOMContentLoaded', function() {
    // CEO 인사말 기능 초기화
    initializeCeoMessage();
    
    // Q&A 토글 기능 초기화
    initializeQAToggle();
    
    // 챗봇 버튼 기능 초기화
    initializeChatbot();
});

// ===== 챗봇 관련 함수 =====
function initializeChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    
    if (chatbotButton) {
        chatbotButton.addEventListener('click', function() {
            // ChatGPT 링크로 새 창 열기
            const chatbotUrl = 'https://chatgpt.com/g/g-6845bd255bf88191a7d86291b3b04127-akiaki-ilsig-annaeseo';
            
            // 새 창으로 열기
            window.open(chatbotUrl, '_blank', 'noopener,noreferrer');
            
            // 버튼 클릭 효과 (선택사항)
            chatbotButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                chatbotButton.style.transform = '';
            }, 150);
        });
        
        // 접근성을 위한 키보드 이벤트
        chatbotButton.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                chatbotButton.click();
            }
        });
    }
}