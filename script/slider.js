const participantsSwiper = new Swiper('.participants-swiper', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    breakpoints: {
        320: {
            spaceBetween: 16,
            slidesPerView: 1,
        },

        550: {
            spaceBetween: 20,
            slidesPerView: 2,
        },
        1025: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
    },
    pagination: {
        el: '.participants .swiper-pagination',
        type: 'fraction',
    },
    navigation: {
        nextEl: '.participants .swiper-button-next',
        prevEl: '.participants .swiper-button-prev',
    },
});

if (window.matchMedia('(max-width: 1025px)').matches) {
    const stagesSwiper = new Swiper('.stages-swiper', {
        breakpoints: {
            320: {
                spaceBetween: 16,
                slidesPerView: 1,
            },

            769: {
                spaceBetween: 20,
                slidesPerView: 2,
            },
        },
        pagination: {
            el: '.stages .swiper-pagination',
            type: 'bullets',
        },
        navigation: {
            nextEl: '.stages .swiper-button-next',
            prevEl: '.stages .swiper-button-prev',
        },
    });
}
