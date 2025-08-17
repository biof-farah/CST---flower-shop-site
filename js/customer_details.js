$(function () {
  function isValidString(value) {
    const regex = /^[a-zA-Z\s]+$/;
    return regex.test(value);
  }

  function isValidNumber(value) {
    const regex = /^\d+$/;
    return regex.test(value);
  }

  $("#nextbtn").on("click", function (e) {
    let isValid = true;
    $(".error-message").remove();

    const firstName = $("#firstName").val();
  if (!isValidString(firstName)) {
    isValid = false;
    $("#firstName").addClass("is-invalid");
    $("#firstName").after(
      '<small class="error-message text-danger">First name should contain only letters.</small>'
    );
  } else {
    $("#firstName").removeClass("is-invalid");
  }

  const lastName = $("#lastName").val();
  if (!isValidString(lastName)) {
    isValid = false;
    $("#lastName").addClass("is-invalid");
    $("#lastName").after(
      '<small class="error-message text-danger">Last name should contain only letters.</small>'
    );
  } else {
    $("#lastName").removeClass("is-invalid");
  }

  const username = $("#username").val();
  if (!username) {
    isValid = false;
    $("#username").addClass("is-invalid");
    $("#username").after(
      '<small class="error-message text-danger">Username is required.</small>'
    );
  } else {
    $("#username").removeClass("is-invalid");
  }

  const city = $("#city").val();
  if (!isValidString(city)) {
    isValid = false;
    $("#city").addClass("is-invalid");
    $("#city").after(
      '<small class="error-message text-danger">City should contain only letters.</small>'
    );
  } else {
    $("#city").removeClass("is-invalid");
  }

  const state = $("#state").val();
  if (!isValidString(state)) {
    isValid = false;
    $("#state").addClass("is-invalid");
    $("#state").after(
      '<small class="error-message text-danger">State should contain only letters.</small>'
    );
  } else {
    $("#state").removeClass("is-invalid");
  }

  const zip = $("#zip").val();
  if (!zip || !/^\d{5}$/.test(zip)) {
    isValid = false;
    $("#zip").addClass("is-invalid");
    $("#zip").after(
      '<small class="error-message text-danger">Enter a valid 5-digit ZIP code.</small>'
    );
  } else if (!isValidNumber(zip)) {
    isValid = false;
    $("#zip").addClass("is-invalid");
    $("#zip").after(
      '<small class="error-message text-danger">Zip should contain only numbers.</small>'
    );
  } else {
    $("#zip").removeClass("is-invalid");
  }


  const address = $("#address").val();
  if (!address) {
    isValid = false;
    $("#address").addClass("is-invalid");
    $("#address").after(
      '<small class="error-message text-danger">Address is required.</small>'
    );
  } else {
    $("#address").removeClass("is-invalid");
  }

  const phoneNumber = $("#phoneNumber").val();
  if (!phoneNumber || !/^\d{11}$/.test(phoneNumber)) {
    isValid = false;
    $("#phoneNumber").addClass("is-invalid");
    $("#phoneNumber").after(
      '<small class="error-message text-danger">Enter a valid 11-digit phone number.</small>'
    );
  } else if (!isValidNumber(phoneNumber)) {
    isValid = false;
    $("#phoneNumber").addClass("is-invalid");
    $("#phoneNumber").after(
      '<small class="error-message text-danger">Phone number should contain only numbers.</small>'
    );
  } else {
    $("#phoneNumber").removeClass("is-invalid");
  }

    if (isValid) {
      const formData = {
        firstName: firstName,
        lastName: lastName,
        username: username,
        city: city,
        state: state,
        zip: zip,
        address: $("#address").val(),
        address2: $("#address2").val(),
        phoneNumber: phoneNumber,
        additionalInfo: $("#additional").val(),
      };
      localStorage.setItem("customerData", JSON.stringify(formData));
      window.location.href = "payment.html";
    } else {
      e.preventDefault();
    }
  });
});