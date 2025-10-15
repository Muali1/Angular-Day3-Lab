import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.pattern(/^\S+$/)]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
          ),
        ],
      ],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator });
  }

passwordMatchValidator(form: FormGroup) {
  const password = form.get('password')?.value;
  const confirmControl = form.get('confirmPassword');
  if (!confirmControl || confirmControl.errors?.['required']) {
    return null;
  }
  if (password !== confirmControl.value) {
    confirmControl.setErrors({ ...confirmControl.errors, mismatch: true });
    return { mismatch: true };
  } else {
    if (confirmControl.errors) {
      delete confirmControl.errors['mismatch'];
      if (!Object.keys(confirmControl.errors).length) {
        confirmControl.setErrors(null);
      } else {
        confirmControl.setErrors(confirmControl.errors);
      }
    }
    return null;
  }
}

  onSubmit() {
    if (this.registerForm.valid) {
      console.log(' Register Data:', this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
