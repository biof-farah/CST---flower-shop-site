$('#contactForm').on('submit', function(event) {
    event.preventDefault();
    const name = $('#name').val();
    const email = $('#email').val();
    const message = $('#message').val();

    const formdata ={
      customer_name : name,
      customer_email : email,
      customer_message : message,
    };
    const existingFeedback = JSON.parse(localStorage.getItem('customerfeedback')) || [];
    existingFeedback.push(formdata);
    localStorage.setItem("customerfeedback", JSON.stringify(existingFeedback));
    $('#thankYouMessage').text(`Thank you, ${name}, for reaching out to us! 🥰`);
    $('#thankYouModal').modal('show');
    $('#contactForm')[0].reset();
  });