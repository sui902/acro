

/* mgnb */
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({
        "right": "0"
    })
})
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({
        "right": "-80%"
    })
})

const visual_list = new Swiper(".visual_list", {
    effect: "fade",

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const info_list = new Swiper(".info_list", {
    slidesPerView: 1,
    centeredSlides: true,
    breakpoints: {

        600: {
            slidesPerView: 2,
        },

        1200: {
            slidesPerView: 3,
        },

    },
    centeredSlides: true,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const tech_txt_list = new Swiper(".tech_txt_list", {
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    effect: "fade",
    fadeEffect: {
        crossFade: true
    },
});
const tech_img_list = new Swiper(".tech_img_list", {
    pagination: {
        el: ".swiper-pagination",
        type: "bullets",
    },
});


$(".gallery ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
});

$(".gnb > li").mouseenter(function () {
    $(this).find(".depth2").stop().fadeIn();
});
$(".gnb > li").mouseleave(function () {
    $(this).find(".depth2").stop().fadeOut();
});

$(".btn_search").click(function () {
    $(".search").fadeIn();
})

$(".search_close").click(function () {
    $(".search").fadeOut();
})

tech_txt_list.controller.control = tech_img_list;
tech_img_list.controller.control = tech_txt_list;