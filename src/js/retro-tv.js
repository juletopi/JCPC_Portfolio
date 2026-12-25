$(document).ready(function() {
    const textElement = $('.typed-text');
    const texts = [
        'Dev Full-Stack',
        'Desenvolvendo sites com PHP Laravel',
        'Construindo automações com Python'
    ];
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        textElement.text(texts[0]);
        return;
    }

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeWriter() {
        const currentText = texts[textIndex];
        
        if (!isDeleting) {
            textElement.text(currentText.substring(0, charIndex));
            charIndex++;
            
            if (charIndex > currentText.length) {
                isDeleting = true;
                setTimeout(typeWriter, 2000);
                return;
            }
        } else {
            textElement.text(currentText.substring(0, charIndex));
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
        }
        
        const speed = isDeleting ? 50 : 100;
        setTimeout(typeWriter, speed);
    }
    
    setTimeout(typeWriter, 1000);
});
