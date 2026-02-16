
(function($){ 
	$(document).ready(function () {  
	  var top = $('.main_wrapper').offset().top;
	  $(window).scroll(function (event) {
		// what the y position of the scroll is
		var y = $(this).scrollTop();
	  
		// whether that's below the form
		if (y >= 450) { // top
		  // if so, ad the fixed class
		  $('body').addClass('fixed');
		} else {
		  // otherwise remove it
		  $('body').removeClass('fixed');
		}
	  });
	});
})(jQuery);
