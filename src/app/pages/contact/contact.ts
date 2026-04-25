import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, TranslateModule, FormsModule, CommonModule],
  templateUrl: './contact.html',
  styles: ``
})
export class Contact {
  form = { name: '', email: '', phone: '', message: '' };
  status: 'idle' | 'sending' | 'success' | 'error' = 'idle';

  constructor(private http: HttpClient) {}

  submit() {
    this.status = 'sending';
    const payload = { ...this.form, access_key: 'eddafa0e-a558-4e79-8552-0b97f001614d' };
    this.http.post('https://api.web3forms.com/submit', payload).subscribe({
      next: () => {
        this.status = 'success';
        this.form = { name: '', email: '', phone: '', message: '' };
      },
      error: () => { this.status = 'error'; }
    });
  }
}
