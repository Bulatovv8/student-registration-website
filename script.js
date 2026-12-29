$(document).ready(function () {
    $('#showInfoBtn').click(function () {
        $('#infoBox').removeClass('d-none').fadeToggle();
    });

    $('.toggle-card').click(function () {
        $(this).next('.card-extra').slideToggle();
    });

    $('.student-card').hover(
        function () {
            $(this).animate({ marginTop: '-10px' }, 200);
        },
        function () {
            $(this).animate({ marginTop: '0px' }, 200);
        }
    );

    $('#slideBtn').click(function () {
        $('#detailsBox').slideToggle();
    });

    $('#message').keyup(function () {
        let count = $(this).val().length;
        $('#textCounter').text('Characters: ' + count);
    });

    $('#registrationForm').submit(function (event) {
        event.preventDefault();
        $('#successAlert').removeClass('d-none').hide().fadeIn();
        $('#registrationForm')[0].reset();
        $('#textCounter').text('Characters: 0');
    });

    $('#clearBtn').click(function () {
        $('#registrationForm')[0].reset();
        $('#textCounter').text('Characters: 0');
        $('#successAlert').fadeOut();
    });
});
