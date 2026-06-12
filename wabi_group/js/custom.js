// mouse move effect 

var lFollowX = 0,
  lFollowY = 0,
  x = 0,
  y = 0,
  friction = 1 / 40;

function moveBackground() {
  x += (lFollowX - x) * friction;
  y += (lFollowY - y) * friction;

  var translate = "translateX(" + x + "px) translateY(" + y + "px)";

  $(".banner_img img, .our_mission, .faq_img").css({
    "-webkit-transform": translate,
    "-moz-transform": translate,
    transform: translate
  });

  window.requestAnimationFrame(moveBackground);
}

$(window).on("mousemove", function(e) {
  var lMouseX = Math.max(-100, Math.min(100, $(window).width() / 2 - e.clientX));
  var lMouseY = Math.max(-100, Math.min(100, $(window).height() / 2 - e.clientY));
  lFollowX = (20 * lMouseX) / 100;
  lFollowY = (10 * lMouseY) / 100;
});

moveBackground();


// slider testimonial

$('.testimonial_slider').slick({
  dots: false,
  infinite: true,
  arrows: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  prevArrow: '<button type="button" class="slick-prev"><i class="fas fa-chevron-up"></i></button>', // Custom previous arrow
  nextArrow: '<button type="button" class="slick-next"><i class="fas fa-chevron-down"></i></button>', // Custom next arrow
  
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
      }
    }
  ]
});

// Adjust height to match the tallest item
function adjustItemHeight() {
  var maxHeight = 0;
  $('.feedback_content').each(function() {
    $(this).css('height', 'auto'); // Reset height to auto
    var itemHeight = $(this).outerHeight();
    if (itemHeight > maxHeight) {
      maxHeight = itemHeight;
    }
  });

  $('.feedback_content').css('height', maxHeight + 'px');
}

// Call the function on window load and resize events
$(window).on('load resize', function() {
  adjustItemHeight();
});



//  faq item

$('.accordion-button').click(function() {
  var $collapse = $(this).attr('data-bs-target');
  var isExpanded = $(this).attr('aria-expanded') === 'true';

  // Check if the clicked item is already open
  if (isExpanded) {
    $($collapse).removeClass('show');
  } else {
    // Close all other open items
    $('.accordion-collapse').removeClass('show collapsing');

    // Open the clicked item
    $(this).removeClass('collapsed');
    $($collapse).addClass('show');
  }
});


$('.accordion-button').click(function(e) {
  var $button = $(this);
  var $circle = $('<div class="circle-effect"></div>');

  // Set the circle's position relative to the button
  var offsetX = e.pageX - $button.offset().left - $button.width() / 20;
  var offsetY = e.pageY - $button.offset().top - $button.height() / 20;
  $circle.css({
    top: offsetY,
    left: offsetX
  });

  // Add the circle to the button
  $button.append($circle);

  // Animate the circle
  setTimeout(function() {
    $circle.css({
      transform: 'scale(5)'
    });
  }, 10);

  // Remove the circle after the animation is complete
  setTimeout(function() {
    $circle.remove();
  }, 1000);
});




// cursor effect

var kinet = new Kinet({
  acceleration: 0.2, // Increase acceleration for faster movement
  friction: 0.2, // Decrease friction for faster movement
  names: ["x", "y"],
});

var circle = document.getElementById('circle');

kinet.on('tick', function(instances) {
  circle.style.transform = `translate3d(${ (instances.x.current) }px, ${ (instances.y.current) }px, 0) rotateX(${ (instances.x.velocity/2) }deg) rotateY(${ (instances.y.velocity/2) }deg)`;
});

document.addEventListener('mousemove', function (event) {
  kinet.animate('x', event.clientX - window.innerWidth/2);
  kinet.animate('y', event.clientY - window.innerHeight/2);
});

var links = document.querySelectorAll('a'); 

links.forEach(function(link) {
  link.addEventListener('mouseover', function() {
    circle.classList.add('bigcircle'); 
  });

  link.addEventListener('mouseout', function() {
    circle.classList.remove('bigcircle'); 
  });
});






// Sticky

    window.addEventListener('scroll', function() {
        var menu = document.getElementById('header');
        var scrollPosition = window.scrollY;
      
        if (scrollPosition > 200) {
          menu.classList.add('sticky');
          menu.classList.remove('stickyout');
        } else {
          menu.classList.remove('sticky');
          menu.classList.add('stickyout');
        }
      });

      

      
// ScrollTop

$(document).ready(function() {
    $(window).scroll(function() {
        if ($(this).scrollTop() > 1000) {
            $('.scrolltop').fadeIn();
        } else {
            $('.scrolltop').fadeOut();
        }
    });

    $('.scrolltop').click(function() {
        $('html, body').animate({ scrollTop: 0 });
    });
});


// Preloader 

$(window).on('load', function() {
    var preloader = $('#preloader');
    setTimeout(function() {
      preloader.fadeOut(500); // Adjust the fadeOut duration (in milliseconds) as needed
    }, 1500); // Adjust the delay (in milliseconds) as needed
  });


// dropdown menu

    // Show dropdown-menu on click
    $('.nav-link.dropdown-toggle').off('click').on('click', function(e) {
      e.preventDefault();
      $(this).siblings('.dropdown-menu').toggleClass('show');
    });

    // Hide dropdown-menu when clicked outside
    $(document).on('click', function(e) {
      if (!$(e.target).closest('.nav-item.dropdown').length) {
        $('.dropdown-menu').removeClass('show');
      }
    });

    $(document).ready(function() {
      $(".bannerservicetbn").click(function() {
        $(".bannerdrop").toggleClass("active");
      });
    });
    