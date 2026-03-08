// Step 5: Using DOM API to Select the Input and CTA

const ctaInput = document.getElementById('cta-input')
const updateButton = document.getElementById('update-cta-btn')
const ctaHeadline = document.getElementById('cta-headline')

updateButton.addEventListener('click', function(){
    const newText = ctaInput.value

    if (newText.trim() !== "") {
        ctaHeadline.textContent = newText
        ctaInput.value = ''
        
    } else {
        alert("Please enter a new headline!")
    }
})
