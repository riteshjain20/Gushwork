$('.menu_toggle').click(function (e) {
  e.stopPropagation();
  $('.nav_items').toggleClass('active');
});
$('.nav_items a').click(function () {
  $('.nav_items').removeClass('active');
});
$(document).click(function (e) {
  if (!$(e.target).closest('.header_section').length) {
    $('.nav_items').removeClass('active');
  }
});

const faqItems = document.querySelectorAll(".faq_item");
faqItems.forEach(item => {
  item.querySelector(".faq_question").addEventListener("click", () => {
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});

$('.hero_section_image').owlCarousel({
  loop: false,
  margin: 20,
  responsive: {
    0: {
      items: 1,
      nav: false,
      dots: true
    },
    600: {
      items: 1,
      nav: false,
      dots: true
    },
    1000: {
      items: 1,
      nav: true,
      dots: false
    }
  },
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>'
  ]
});


$('.testionial_body').owlCarousel({
  loop: false,
  margin: 20,
  responsive: {
    0: {
      items: 1,
      nav: false,
      dots: true
    },
    600: {
      items: 2,
      nav: false,
      dots: true
    },
    1000: {
      items: 3,
      nav: true,
      dots: false
    }
  },
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>'
  ]
});


$('.service_card_body').owlCarousel({
  loop: false,
  margin: 20,
  responsive: {
    0: {
      items: 1,
      nav: false,
      dots: true
    },
    600: {
      items: 2,
      nav: false,
      dots: true
    },
    1000: {
      items: 3,
      nav: true,
      dots: false
    }
  },
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>'
  ]
});

$('.manufacturing_process_image').owlCarousel({
  loop: false,
  margin: 20,
  responsive: {
    0: {
      items: 1,
      nav: false,
      dots: true
    },
    600: {
      items: 1,
      nav: false,
      dots: true
    },
    1000: {
      items: 1,
      nav: true,
      dots: false
    }
  },
  navText: [
    '<i class="fa-solid fa-chevron-left"></i>',
    '<i class="fa-solid fa-chevron-right"></i>'
  ]
});