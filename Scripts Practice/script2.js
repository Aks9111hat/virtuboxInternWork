function validateForm() {
  // Get the form fields and their values
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var phone = document.getElementById("phone").value;
  var address = document.getElementById("address").value;
  var pincode = document.getElementById("pincode").value;

  // Validate the form fields
  if (
    name == "" ||
    email == "" ||
    password == "" ||
    phone == "" ||
    address == "" ||
    pincode == ""
  ) {
    alert("Please fill in all the fields.");
    return;
  }

  // Redirect the user to the welcome page with the form data as URL parameters
  window.location.href =
    "welcome.html?name=" +
    name +
    "&email=" +
    email +
    "&password=" +
    password +
    "&phone=" +
    phone +
    "&address=" +
    address +
    "&pincode=" +
    pincode;
}
