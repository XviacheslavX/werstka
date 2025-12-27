document.addEventListener("DOMContentLoaded", (event) => {
    // Home slider
    new Swiper('.js-registration-page-slider', {
        loop: true,
        spaceBetween: 10,
        autoplay: {
            delay: 3000,
        },
        pagination: {
            el: '.swiper-pagination',
        },
    });


    // Servers slider
    new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 0,
            stretch: -48,
            modifier: 1,
            slideShadows: false,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".swiper-pagination",
        },
    });

    // Loading page progress
    if (document.getElementById('js-progress-bar')) {
        const queryProgress = new Mprogress({
            template: 1,
            parent: '#js-progress-bar'
        });

        queryProgress.set(0.44);
    }


    // GB SLIDER
    if (document.getElementById('arbitrary-values-slider')) {
        var arbitraryValuesSlider = document.getElementById('arbitrary-values-slider');
        var arbitraryValuesForSlider = [
            '1G',
            '2G',
            '3G',
            '4G',
            '5G',
            '6G',
            '7G',
            '8G',
            '9G',
            '10G',
            '11G',
            '12G',
            '13G',
            '14G',
            '15G',
            '16G',
        ];

        var format = {
            to: function (value) {
                return arbitraryValuesForSlider[Math.round(value)];
            },
            from: function (value) {
                return arbitraryValuesForSlider.indexOf(value);
            }
        };

        noUiSlider.create(arbitraryValuesSlider, {
            // start values are parsed by 'format'
            start: '1G',
            range: {min: 0, max: arbitraryValuesForSlider.length - 1},
            step: 1,
            tooltips: false,
            format: format,
            pips: {mode: 'steps', format: format, density: 3},
            connect: true,
        });
    }
});
