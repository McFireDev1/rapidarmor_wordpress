// JavaScript Document


function detectmob() { 
 if(navigator.userAgent.match(/Android|webOS|iPhone|iPad|iPod|BlackBerry|Windows Phone/)){
    return true;
  } else {
    return false;
  }
}


if(detectmob() == false) {	
	(function($){ 
		$(document).ready(function() {
			var $window = $(window),
				windowHeight = $window.height();
		 
			// Schleife über alle section-Elemente mit dem entsprechenden data-type
			$('#keyvisual').each(function() {
				var $section = $(this);
		 
				// Höhe der section für das 100% hohe Hintergrundbild auf die aktuelle Fenstergröße skalieren
				// $section.height(windowHeight);
		 
				// Abstand der aktuellen section bis zum oberen Bildschirmrand im $section-Objekt als Offset speichern
				$section.data('offset', $section.offset().top);
		 
				// wenn der Nutzer nach unten scrollt soll die Position des Hintergrundes neu berechnet und gesetzt werden
				$(window).scroll(function() {
					if($section.data('speed')) {
						var $speed = $section.data('speed'); 
					} else {
						var $speed = '10';
					}
					// neue Y-Position = (gescrollter Bereich - Offset der section) / in data-speed definierte Geschwindigkeit
					// da der Hintergrund nach oben gescrollt werden soll, wird das Ergebnis anschließend negiert
					var yPos = -(($window.scrollTop() - $section.data('offset')) / $speed ) + 65;
		 
					// berechnete Y-Koordinate dem entsprechenden Hintergrund zuweisen
					var backgroundCoords = 'center '+ yPos + 'px';					
					$section.get(0).style.setProperty('background-position', backgroundCoords, 'important');
					//$section.css({ backgroundPosition: backgroundCoords });
				});
			});
		});
		
	})(jQuery);
}