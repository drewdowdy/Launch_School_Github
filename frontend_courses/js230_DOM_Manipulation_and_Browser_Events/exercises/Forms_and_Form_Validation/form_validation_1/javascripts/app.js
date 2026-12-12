class App {
  constructor() {
    this.form = document.querySelector('form');
    this.inputs = [...document.querySelectorAll('input')];
    this.button = document.querySelector('button');
    this.confirmation = document.querySelector('#sign-up-confirmation');
    
    this.form.addEventListener('submit', this.handleSubmit.bind(this));
    
    for (let input of this.inputs) {
      input.addEventListener('focusout', this.handleFocusOut.bind(this));
      input.addEventListener('focusin', this.handleFocusIn.bind(this));
    }
  }

  handleSubmit(event) {
    event.preventDefault();

    let allValid = this.validateInputs(this.inputs);

    if (allValid) {
      this.button.disabled = true;
      this.showConfirmation('Registration Complete 🎉', 'green');
    } else {
      for (let input of this.inputs) {
        this.showError(input);
      }
      
      this.showConfirmation('Fix above errors before submitting', 'red');
    }
  }

  showConfirmation(msg, textColor) {
    this.confirmation.classList.remove('hidden');
    this.confirmation.style.color = textColor;
    this.confirmation.textContent = msg;
  }

  handleFocusOut(event) {
    let input = event.currentTarget; 
    let errorMessageSpan = input.nextElementSibling;

    let errorMessage = this.getErrorMessage(input);
    
    if (errorMessage) {
      errorMessageSpan.textContent = errorMessage;
    } else {
      errorMessageSpan.textContent = '';
    }
  }

  handleFocusIn(event) {
    let input = event.currentTarget;
    let errorMessageSpan = input.nextElementSibling;
    errorMessageSpan.textContent = '';
  }

  getInputName(input) {
    return input.getAttribute('name')
        .split('-')
        .map(w => w[0].toUpperCase() + w.slice(1))
        .join(' ');
  }

  getErrorMessage(input) {
    let name = this.getInputName(input);

    if (input.validity.valueMissing) {
      return `* ${name} is required`;
    } else if (input.validity.patternMismatch) {
      return `* Please input a valid ${name}`;
    } else if (input.validity.tooShort) {
      return `* ${name} must be at least ${input.minLength} characters long`;
    } else {
      return '';
    }
  }

  showError(input) {
    let errorSpan = input.nextElementSibling;
    let message = this.getErrorMessage(input);
    errorSpan.textContent = message;
  }

  validateInputs(inputs) {
    return inputs.reduce((allValid, input) => {
      if (this.getErrorMessage(input)) allValid = false;
      return allValid;
    }, true);
  }
}

new App();
