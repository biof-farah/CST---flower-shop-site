$(document).ready(function() {
    const storedFontSize = localStorage.getItem('font-size');
    if (storedFontSize) {
        $('body').css('font-size', storedFontSize);
    }

    $('#font-size-form').on('submit', function(e) {
        e.preventDefault();

        const selectedFontSize = $('#font-size-select').val();

        let fontSize = '16px'; 
        if (selectedFontSize === 'small') {
            fontSize = '12px';
        } else if (selectedFontSize === 'large') {
            fontSize = '20px';
        }

        $('body').css('font-size', fontSize);

        localStorage.setItem('font-size', fontSize);

        $('#success-message').removeClass('d-none');
    });
});