
const codes = document.querySelectorAll('.code');

codes[0].focus();

codes.forEach((code, index) => {

    // Move to next input when a digit is entered
    code.addEventListener('input', (e) => {
        const value = e.target.value;

        // Allow only digits
        e.target.value = value.replace(/[^0-9]/g, '').slice(-1);

        if (e.target.value !== '' && index < codes.length - 1) {
            codes[index + 1].focus();
        }
    });

    // Handle backspace
    code.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace') {
            e.preventDefault();

            if (code.value !== '') {
                code.value = '';
            } else if (index > 0) {
                codes[index - 1].value = '';
            }

            if (index > 0) {
                codes[index - 1].focus();
            }
        }
    });

});

