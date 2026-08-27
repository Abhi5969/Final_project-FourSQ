
document.getElementById('toggler').addEventListener('click', toggling)



function toggling() {
    // alert("clicked")
    document.querySelector('.nav_links').classList.toggle('showNavlist')

}

// console.log($);

$(function () {
    $('.project-all2').hide()
    $('.btn-hide-pro').hide()

    $('.btn-view-pro').on('click', function () {
        $(this).hide()
        $('.btn-hide-pro').show()
        $('.project-all2').slideDown(500)
    })
    $('.btn-hide-pro').on('click', function () {
        $(this).hide()
        $('.btn-view-pro').show()
        $('.project-all2').slideUp(500)
    })
})

// swiper js

let swiper = new Swiper('.mySwiper', {
    slidesPerView: 3,
    spaceBetween: 30,
    autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {

        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 50,
        },
    },
});

let swiper1 = new Swiper('.mySwiper1', {
    slidesPerView: 3,
    spaceBetween: 30,
    autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {

        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 50,
        },
    },
});

let swiper2 = new Swiper('.mySwiper2', {
        slidesPerView: 1,
        spaceBetween: 10,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          '@0.00': {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          '@0.75': {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          '@1.00': {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          '@1.50': {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        },
      });

//   accodian


$(function () {
    $('.up_text1').hide();
    $('.up_text2').hide();
    $('.up_text3').hide();
    $('.up_text4').hide();
    $('.para_1').hide();
    $('.para_2').hide();
    $('.para_3').hide();
    $('.para_4').hide();

    // textdown
    $('.down_text1').on('click', function () {
        $('.para_1').slideDown(1000);
        $(this).hide();
        $('.up_text1').show();
    })
    $('.up_text1').on('click', function () {
        $('.para_1').slideUp(1000);
        $(this).hide();
        $('.down_text1').show();
    })
    $('.down_text2').on('click', function () {
        $('.para_2').slideDown(1000);
        $(this).hide();
        $('.up_text2').show();
    })
    $('.up_text2').on('click', function () {
        $('.para_2').slideUp(1000);
        $(this).hide();
        $('.down_text2').show();
    })
    $('.down_text3').on('click', function () {
        $('.para_3').slideDown(1000);
        $(this).hide();
        $('.up_text3').show();
    })
    $('.up_text3').on('click', function () {
        $('.para_3').slideUp(1000);
        $(this).hide();
        $('.down_text3').show();
    })

    $('.down_text4').on('click', function () {
        $('.para_4').slideDown(1000);
        $(this).hide();
        $('.up_text4').show();
    })

    $('.up_text4').on('click', function () {
        $('.para_4').slideUp(1000);
        $(this).hide();
        $('.down_text4').show();
    })


})