function validateForm() {
  const Name = document.getElementById("name").value;
  const Email = document.getElementById("email").value;
  const Phone = document.getElementById("phone").value;
  const Password = document.getElementById("password").value;
  const Address = document.getElementById("address").value;
  const pincode = document.getElementById("pincode").value;
  VirtuBoxScriptResponse("Registration Kiosk", {
    name: Name,
    Email: Email,
    Mobile: Phone,
    password: Password,
    Address: Address,
    pincode: pincode,
  });
  window.location.href = "welcome.html";
  alert("call");
}

function VirtuBoxScriptResponse(name, json) {
  alert("hii aKshat");
  var command = "script-response";
  var args = JSON.stringify({ group: name });
  var data = JSON.stringify(json);
  try {
    let output = VirtuBoxWeb.execute(command, args, data);
    output.then((response) => {
      if (response.status == "success") {
        console.log(response);
      } else {
        alert("Data Not Save");
      }
    });
  } catch (err) {}
}

/*document.getElementById("signupButton").addEventListener("click", function () {
  window.location.href = "https://app.virtubox.io/app-v9pmzc8m/newpage";
});*/

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const pincode = document.getElementById("pincode").value;

  // Display the user's information in welcome.html
  displayUserInfo(name, email, phone, address, pincode);
});

function displayUserInfo(name, email, phone, address, pincode) {
  const userInfo = document.getElementById("userInfo");
  userInfo.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Address:</strong> ${address}</p>
    <p><strong>Pincode:</strong> ${pincode}</p>
  `;
}
