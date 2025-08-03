function validateData(data){
    if (!data.name.trim()) {
        alert('Name cannot be empty.');
        return false;
    }

    if (!data.lastname.trim()) {
        alert('Last name cannot be empty.');
        return false;
    }

    if (!/^\d{10}$/.test(data.mobile)) {
        alert('Mobile number must be exactly 10 digits and contain only numbers.');
        return false;
    }

    if (!data.address_line1.trim()) {
        alert('Address Line 1 cannot be empty.');
        return false;
    }

    if (!data.reason.trim()) {
        alert('Reason cannot be empty.');
        return false;
    }

    return true;
}

function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const data = {
        name: form.fname.value,
        lastname: form.lname.value,
        mobile: form.mobile.value,
        address_line1: form.address_line1.value,
        address_line2: form.address_line2.value,
        address_line3: form.address_line3.value,
        reason: form.reason.value
    };
    
    let flag = validateData(data);

    if(flag){
        localStorage.setItem('contactFormData', JSON.stringify(data));
        window.location.href = 'thankyou.html';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});