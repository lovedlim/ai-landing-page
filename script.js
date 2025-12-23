// ========================================
// 스크롤 애니메이션 및 인터랙션
// ========================================

// Intersection Observer를 사용한 요소 노출 감지
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 페이드인 애니메이션이 필요한 요소들 감지
document.querySelectorAll('.card, .about .container, .topics .section-title').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ========================================
// 스크롤 진행률 인디케이터
// ========================================
function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = window.scrollY;
    const scrollPercent = (scrolled / windowHeight) * 100;
    
    // 콘솔에 진행률 출력 (필요시 UI에 추가 가능)
    // console.log(`Scroll progress: ${scrollPercent.toFixed(1)}%`);
}

window.addEventListener('scroll', updateScrollProgress);

// ========================================
// 네비게이션 하이라이트 (활성 섹션)
// ========================================
function updateActiveSection() {
    const sections = document.querySelectorAll('section');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    // 활성 섹션 정보 (필요시 네비게이션 업데이트)
    // console.log('Current section:', currentSection);
}

window.addEventListener('scroll', updateActiveSection);

// ========================================
// 커피챗 버튼 클릭 핸들링
// ========================================
const ctaButton = document.querySelector('.cta-button');

ctaButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    // 여기에 추후 구글 폼 링크 추가
    // window.location.href = 'https://forms.gle/your-form-id';
    
    // 임시로 알림 표시
    alert('커피챗 예약 폼은 준비중입니다. 곧 활성화됩니다!');
});

// ========================================
// 부드러운 스크롤 이동
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // "#" 만 있는 경우는 무시
        if (href === '#') {
            e.preventDefault();
            return;
        }

        e.preventDefault();
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// 페이지 로드 시 애니메이션
// ========================================
window.addEventListener('load', () => {
    console.log('페이지 로드 완료');
    
    // 페이지가 로드되면 히어로 섹션의 콘텐츠 애니메이션 활성화
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 0.8s ease-out';
    }
});

// ========================================
// 터치 친화적 버튼 피드백
// ========================================
const buttons = document.querySelectorAll('.cta-button, button');

buttons.forEach(button => {
    button.addEventListener('touchstart', () => {
        button.style.transform = 'scale(0.98)';
    });

    button.addEventListener('touchend', () => {
        button.style.transform = 'scale(1)';
    });
});

// ========================================
// 성능 최적화: 패시브 이벤트 리스너
// ========================================
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(() => {
        updateScrollProgress();
        updateActiveSection();
    });
}, { passive: true });

// ========================================
// 디버그 정보 (개발 중에만)
// ========================================
console.log('랜딩 페이지 초기화 완료');
console.log('- 반응형 디자인: 모바일 최적화 완료');
console.log('- 스크롤 애니메이션: 활성화');
console.log('- 커피챗 버튼: 추후 구글 폼 링크 연결 필요');

