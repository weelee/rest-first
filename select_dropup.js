
(function ($) {
  Drupal.behaviors.restfirst_select_dropup = {
	  attach: function (context, settings) {
		  var countryToggle = $('.country-toggle', context),
			  selectedCountry = countryToggle.attr('data-selected'),
			  selectedCountryLabel = countryToggle.find('.selected-country'),
			countryList = $('.country-selector', context);

		  countryToggle.click(function() {
			countryList.toggleClass('opened');
			var selectedCountryLabelVal = selectedCountryLabel.text() === 'Select Country' ? selectedCountry : 'Select Country';
			
			selectedCountryLabel.text(selectedCountryLabelVal);
		  });
	  }
 };
})(jQuery);
