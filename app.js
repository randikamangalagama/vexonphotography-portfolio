const shoots = [
    { id: 1, title: "Shoot 1", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779875262/11_mo7tmu.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875258/17_xhuuqk.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875257/8_p9pton.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875255/27_n9q9ll.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875255/16_qygsnv.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875233/21_yk6cfb.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875229/7_ukzmgw.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875228/18_cg6wjc.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875223/3_vh5rdq.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875219/2_lvplsi.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779875211/2_1_slxqyh.jpg"] },
    { id: 2, title: "Shoot 2", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779871377/DSC01057_utxhml.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871379/DSC01086_nh6y6a.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871380/DSC01082_c0g0bg.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871380/DSC01088_zdybza.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871380/DSC01072_x1fyww.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871380/DSC01092_-_Copy_s3mv2z.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871381/DSC01158_nyhoya.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871381/DSC01090_a7tyze.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871382/DSC01199_mtkdsc.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871383/DSC01215-Enhanced-NR_inkln4.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871384/PXL_20260207_042251354.PORTRA4IT_l7lyfm.jpg"] },
    { id: 3, title: "Shoot 3", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779871625/91764_vcw4rn.png", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871620/91932_rwzq9m.png", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871617/91596_zalnzt.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871602/91641_fqbh5b.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871594/91673_sbwy4f.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871589/91748_tpiekf.png", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871572/91752_gpin24.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871568/91656_1_stmmzx.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871511/91744_i6segt.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871492/91687_1_oj7pj6.jpg"] },
    { id: 4, title: "Shoot 4", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779871839/7_sphc5n.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871836/4_khgqlu.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871825/5_lyy0xd.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871823/6_sainss.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871805/9_sd9qya.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871804/10_ntz66h.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871781/8_tf6wm7.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871768/2_y94oe9.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871765/3_gpcsgy.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871751/1_gm89jq.jpg"] },
    { id: 5, title: "Shoot 5", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779871996/DSC07935_ae0yh8.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871992/DSC07869_nnrzoh.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871975/DSC07954_cqsyse.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871970/DSC07897_ni6ph4.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871963/DSC07941_vww5wu.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871952/DSC07917_rxuzom.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871929/DSC07861_edugzo.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779871928/DSC07903_xeokyq.jpg"] },
    { id: 6, title: "Shoot 6", images: ["https://res.cloudinary.com/dyfwks8az/image/upload/v1779872737/IMG-20260427-WA0006_f8ueo7.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872758/DSC09942_d5czpd.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872753/DSC09694_jimqgu.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872753/DSC09742_ziwv3p.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872743/DSC00092_c5a1ev.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872794/DSC09854_rugxxw.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872779/DSC09998_lcao2i.jpg", "https://res.cloudinary.com/dyfwks8az/image/upload/v1779872768/DSC09980_p1s9su.jpg"] }
];

let swiperInstance = null;

// ==========================================
// 1. Core Navigation & Entry Animations
// ==========================================
document.getElementById("enter-btn").addEventListener("click", () => {
    gsap.to("#bg-video", { scale: 3.5, filter: "blur(30px)", opacity: 0, duration: 2, ease: "power4.inOut" });
    
    gsap.to("#hero-screen", { 
        z: -1500, rotationX: 45, rotationY: -30, opacity: 0, duration: 1.8, ease: "power4.inOut",
        onComplete: () => {
            document.getElementById("hero-screen").style.display = "none";
            loadCategories();
        }
    });
});

function loadCategories() {
    const catScreen = document.getElementById("categories-screen");
    catScreen.classList.remove("hidden");
    document.body.style.overflow = "auto";

    gsap.fromTo(catScreen, 
        { z: 1500, rotationX: -30, opacity: 0 }, 
        { z: 0, rotationX: 0, opacity: 1, duration: 1.5, ease: "expo.out" }
    );

    const container = document.getElementById("categories-container");
    container.innerHTML = '';

    shoots.forEach((shoot) => {
        const card = document.createElement("div");
        card.className = "relative group cursor-pointer overflow-hidden rounded-[2rem] aspect-[3/4] bg-neutral-900 border border-white/5 shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]";
        
        const img = document.createElement("img");
        img.src = shoot.images[0];
        img.className = "w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100";

        const overlay = document.createElement("div");
        overlay.className = "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col items-center justify-end pb-8 md:pb-12 opacity-80 group-hover:opacity-100 transition-opacity duration-500";
        
        const title = document.createElement("h2");
        title.innerText = shoot.title;
        title.className = "text-white text-base md:text-xl font-light tracking-[0.4em] uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out";

        const subtext = document.createElement("p");
        subtext.innerText = "Click to view gallery";
        subtext.className = "text-[7px] md:text-[8px] tracking-[0.3em] uppercase text-white/40 mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out";

        overlay.appendChild(title);
        overlay.appendChild(subtext);
        card.appendChild(img);
        card.appendChild(overlay);
        
        card.onclick = () => openShootGallery(shoot);
        container.appendChild(card);
    });
}

// ==========================================
// 2. Portfolio Gallery & Parallax Scroll
// ==========================================
function openShootGallery(shoot) {
    gsap.to("#categories-screen", { 
        scale: 1.2, opacity: 0, filter: "blur(20px)", duration: 1, ease: "power3.inOut", 
        onComplete: () => {
            document.getElementById("categories-screen").classList.add("hidden");
            
            const portfolioScreen = document.getElementById("portfolio-screen");
            portfolioScreen.classList.remove("hidden");
            portfolioScreen.scrollTop = 0; 
            document.getElementById("shoot-title-display").innerText = shoot.title;
            
            renderMasonryGrid(shoot.images);

            gsap.fromTo("#portfolio-screen",
                { rotationY: 45, opacity: 0, scale: 0.9 },
                { rotationY: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power4.out" }
            );
        }
    });
}

document.getElementById("back-to-categories").addEventListener("click", () => {
    gsap.to("#portfolio-screen", { 
        rotationY: -45, opacity: 0, scale: 0.9, duration: 1, ease: "power3.inOut", 
        onComplete: () => {
            document.getElementById("portfolio-screen").classList.add("hidden");
            const catScreen = document.getElementById("categories-screen");
            catScreen.classList.remove("hidden");
            
            gsap.fromTo(catScreen, 
                { scale: 1.2, opacity: 0, filter: "blur(20px)" }, 
                { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power4.out" }
            );
        }
    });
});

function renderMasonryGrid(images) {
    const colLeft = document.getElementById('col-left');
    const colRight = document.getElementById('col-right');
    colLeft.innerHTML = '';
    colRight.innerHTML = '';
    
    gsap.set("#gallery", { opacity: 1 });

    images.forEach((url, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = "relative overflow-hidden rounded-xl md:rounded-2xl group cursor-pointer bg-neutral-900 border border-white/5"; 
        
        const img = document.createElement('img');
        img.src = url;
        img.loading = "lazy";
        img.className = "w-full object-cover block transition-transform duration-[1s] ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100";

        itemDiv.appendChild(img);
        itemDiv.onclick = () => openLightbox(images, url); 
        
        if (index % 2 === 0) { colLeft.appendChild(itemDiv); } 
        else { colRight.appendChild(itemDiv); }
        
        gsap.fromTo(itemDiv, 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.6, delay: Math.min(index * 0.04, 0.4), ease: "power2.out" }
        );
    });
}

// Mobile Viewport එකේදී smooth parallax එකක් තියාගන්න scrolling factor එක limit කලා
document.getElementById("portfolio-screen").addEventListener("scroll", (e) => {
    const scrollY = e.target.scrollTop;
    const isMobile = window.innerWidth < 768;
    
    const leftFactor = isMobile ? -0.02 : -0.05;
    const rightFactor = isMobile ? 0.03 : 0.08;

    gsap.to("#col-left", { y: scrollY * leftFactor, duration: 0.4, ease: "power1.out", overwrite: "auto" });
    gsap.to("#col-right", { y: scrollY * rightFactor, duration: 0.4, ease: "power1.out", overwrite: "auto" });
});

// ==========================================
// 3. 100% Mobile Optimized 3D Swiper Lightbox
// ==========================================
function openLightbox(images, currentUrl) {
    const lb = document.getElementById('lightbox');
    const wrapper = document.getElementById('swiper-wrapper-container');
    
    wrapper.innerHTML = ''; 

    images.forEach(imgUrl => {
        const slide = document.createElement('div');
        slide.className = "swiper-slide";
        slide.innerHTML = `<img src="${imgUrl}" alt="Vexon Photo">`;
        wrapper.appendChild(slide);
    });

    const targetIndex = images.indexOf(currentUrl);
    
    lb.classList.remove('opacity-0', 'pointer-events-none');
    lb.classList.add('opacity-100', 'pointer-events-auto');

    if (swiperInstance) {
        swiperInstance.destroy(true, true);
        swiperInstance = null;
    }

    // Swiper touch configurations උපරිමයෙන් mobile optimization වලට සෙට් කලා
    swiperInstance = new Swiper(".mySwiper", {
        initialSlide: Math.max(0, targetIndex),
        grabCursor: true,
        touchStartPreventDefault: false,
        simulateTouch: true,
        longSwipes: true,
        longSwipesRatio: 0.3,
        resistanceRatio: 0.5,
        effect: "creative",
        creativeEffect: {
            prev: { shadow: false, translate: ["-120%", 0, -500], rotate: [0, 0, -15] },
            next: { shadow: false, translate: ["120%", 0, -500], rotate: [0, 0, 15] },
        },
        speed: 600 
    });
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    
    lb.classList.remove('opacity-100', 'pointer-events-auto');
    lb.classList.add('opacity-0', 'pointer-events-none');
    
    setTimeout(() => {
        if (swiperInstance) {
            swiperInstance.destroy(true, true);
            swiperInstance = null;
        }
    }, 400); 
}