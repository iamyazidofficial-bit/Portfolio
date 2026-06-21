/**
* PHP Email Form Validation - v3.11
* URL: https://bootstrapmade.com/php-email-form/
* Author: BootstrapMade.com
*/
(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach( function(e) {
    // Real-time space check
    let formInputs = e.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
      input.addEventListener('input', function() {
        let hasSpace = false;
        formInputs.forEach(inp => {
          if (inp.value.includes(' ')) {
            hasSpace = true;
          }
        });

        if (hasSpace) {
          displayError(e, 'Spaces are not allowed!');
        } else {
          e.querySelector('.error-message').classList.remove('d-block');
        }
      });
    });

    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;

      // Validate inputs: reject if any field contains a space
      let inputs = thisForm.querySelectorAll('input, textarea');
      let containsSpace = false;
      inputs.forEach(input => {
        if (input.value.includes(' ')) {
          containsSpace = true;
        }
      });

      if (containsSpace) {
        displayError(thisForm, 'Spaces are not allowed!');
        return;
      }

      // Detailed field validations
      let nameField = thisForm.querySelector('input[name="name"]');
      if (nameField) {
        let name = nameField.value.trim();
        if (name.length === 0) {
          displayError(thisForm, 'Name field is required!');
          return;
        } else if (name.length < 3) {
          displayError(thisForm, 'Name must be at least 3 characters long!');
          return;
        }
      }

      let emailField = thisForm.querySelector('input[name="email"]');
      if (emailField) {
        let email = emailField.value.trim();
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.length === 0) {
          displayError(thisForm, 'Email field is required!');
          return;
        } else if (!emailPattern.test(email)) {
          displayError(thisForm, 'Please enter a valid email address!');
          return;
        }
      }

      let subjectField = thisForm.querySelector('input[name="subject"]');
      if (subjectField) {
        let subject = subjectField.value.trim();
        if (subject.length === 0) {
          displayError(thisForm, 'Subject field is required!');
          return;
        } else if (subject.length < 4) {
          displayError(thisForm, 'Subject must be at least 4 characters long!');
          return;
        }
      }

      let messageField = thisForm.querySelector('textarea[name="message"]');
      if (messageField) {
        let message = messageField.value.trim();
        if (message.length === 0) {
          displayError(thisForm, 'Message field is required!');
          return;
        } else if (message.length < 10) {
          displayError(thisForm, 'Message must be at least 10 characters long!');
          return;
        }
      }

      let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');
      
      if( ! action ) {
        displayError(thisForm, 'The form action property is not set!');
        return;
      }
      thisForm.querySelector('.loading').classList.add('d-block');
      thisForm.querySelector('.error-message').classList.remove('d-block');
      thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData( thisForm );

      if ( recaptcha ) {
        if(typeof grecaptcha !== "undefined" ) {
          grecaptcha.ready(function() {
            try {
              grecaptcha.execute(recaptcha, {action: 'php_email_form_submit'})
              .then(token => {
                formData.set('recaptcha-response', token);
                php_email_form_submit(thisForm, action, formData);
              })
            } catch(error) {
              displayError(thisForm, error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!')
        }
      } else {
        php_email_form_submit(thisForm, action, formData);
      }
    });
  });

  function php_email_form_submit(thisForm, action, formData) {
    let options = {
      method: 'POST',
      body: formData,
      headers: {'X-Requested-With': 'XMLHttpRequest'}
    };

    if (action.includes('formspree.io')) {
      options.headers['Accept'] = 'application/json';
    }

    fetch(action, options)
    .then(response => {
      if( response.ok ) {
        if (action.includes('formspree.io')) {
          return response.json();
        }
        return response.text();
      } else {
        if (action.includes('formspree.io')) {
          return response.json().then(data => {
            if (data && data.errors) {
              throw new Error(data.errors.map(err => err.message).join(', '));
            } else if (data && data.error) {
              throw new Error(data.error);
            } else {
              throw new Error(`${response.status} ${response.statusText}`);
            }
          }).catch(err => {
            throw new Error(err.message || `${response.status} ${response.statusText}`);
          });
        }
        throw new Error(`${response.status} ${response.statusText} ${response.url}`); 
      }
    })
    .then(data => {
      thisForm.querySelector('.loading').classList.remove('d-block');
      if (action.includes('formspree.io')) {
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset();
      } else if (data.trim() == 'OK') {
        thisForm.querySelector('.sent-message').classList.add('d-block');
        thisForm.reset(); 
      } else {
        throw new Error(data ? data : 'Form submission failed and no error message returned from: ' + action); 
      }
    })
    .catch((error) => {
      displayError(thisForm, error);
    });
  }

  function displayError(thisForm, error) {
    thisForm.querySelector('.loading').classList.remove('d-block');
    thisForm.querySelector('.error-message').innerHTML = error;
    thisForm.querySelector('.error-message').classList.add('d-block');
  }

})();
