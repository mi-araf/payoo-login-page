console.log('hello');

document.getElementById("login-btn").addEventListener('click', function () {
    // 1. get the mobile number
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);
    
    // 2. get the pin
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    console.log(pin);

    // 3. match pin & mobile number
    if (contactNumber == "01234567890" && pin == '1234') {
        // 3.1. true:::>> alter> homepage
        alert('login Success!!!!');

        // window.location.replace('/home.html');
        window.location.assign('/home.html');   // age jei page e chilam, sheta history te thakbe
    } else { 
        // 3.2. false:::>> alter> return
        alert('login failed');
        return;
    }

})