document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 1;
    const totalSteps = 3;

    const form = document.getElementById('multi-step-form');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const progressLine = document.getElementById('progress-line');

    
    const stepContents = document.querySelectorAll('.step-content');
    const stepIndicators = document.querySelectorAll('.step-item');

    

    
    const updateUI = () => {
        
        stepContents.forEach(content => {
            content.classList.add('hidden');
        });
        document.querySelector(`[data-step-content="${currentStep}"]`).classList.remove('hidden');

        
        stepIndicators.forEach(indicator => {
            const step = parseInt(indicator.dataset.step);
            const circle = indicator.querySelector('.step-circle');
            const label = indicator.querySelector('span');

            
            circle.className = 'step-circle w-10 h-10 flex justify-center items-center rounded-full border-4 font-bold text-lg shadow-md transition-all duration-300';
            indicator.classList.remove('opacity-100');
            label.className = 'text-sm font-medium mt-2 whitespace-nowrap transition-all duration-300';
            
            if (step < currentStep) {
            
                circle.classList.add('border-green-500', 'bg-green-500', 'text-white');
                circle.innerHTML = '<i class="fas fa-check"></i>';
                label.classList.add('text-green-600');
            } else if (step === currentStep) {
                
                circle.classList.add('border-indigo-500', 'bg-indigo-500', 'text-white');
                circle.innerHTML = step;
                label.classList.add('text-indigo-600');
                indicator.classList.add('opacity-100');
            } else {
                
                circle.classList.add('border-gray-300', 'bg-white', 'text-gray-400');
                circle.innerHTML = step;
                label.classList.add('text-gray-500');
                indicator.classList.add('opacity-50');
            }
        });

        
        const progressPercent = (currentStep - 1) / (totalSteps - 1) * 100;
        progressLine.style.width = `${progressPercent}%`;


        prevBtn.classList.toggle('invisible', currentStep === 1);
        nextBtn.classList.toggle('hidden', currentStep === totalSteps);
        submitBtn.classList.toggle('hidden', currentStep !== totalSteps);
    };

    const validateStep = () => {
        const currentContent = document.querySelector(`[data-step-content="${currentStep}"]`);
        const requiredInputs = currentContent.querySelectorAll('[required]');
        let isValid = true;

        requiredInputs.forEach(input => {
            const errorElement = document.querySelector(`[data-error-for="${input.id}"]`);
            
            if (!input.value || (input.type === 'email' && !input.value.includes('@'))) {
                isValid = false;
                input.classList.add('border-red-500', 'ring-red-500');
                input.classList.remove('border-gray-300');
                errorElement.classList.remove('hidden');
            } else {
                input.classList.remove('border-red-500', 'ring-red-500');
                input.classList.add('border-gray-300');
                errorElement.classList.add('hidden');
            }
        });

        return isValid;
    };
    
    
    const populateReview = () => {
        document.getElementById('review-name').textContent = document.getElementById('name').value;
        document.getElementById('review-email').textContent = document.getElementById('email').value;
        document.getElementById('review-project-name').textContent = document.getElementById('project-name').value;
        
        const scopeSelect = document.getElementById('project-scope');
        document.getElementById('review-project-scope').textContent = scopeSelect.options[scopeSelect.selectedIndex].text;
    };

    

    prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateUI();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (validateStep()) {
            if (currentStep < totalSteps) {
                currentStep++;
                if (currentStep === totalSteps) {
                    populateReview(); 
                }
                updateUI();
            }
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        alert('Application Submitted Successfully!');
        
        
        form.reset();
        currentStep = 1;
        updateUI();
    });

    
    updateUI();
});