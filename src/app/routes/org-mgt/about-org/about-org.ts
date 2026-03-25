import { Component, inject } from '@angular/core';
import { PageHeader } from '@shared';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-org-mgt-about-org',
  imports: [
    PageHeader,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatIcon,
    MatButton,
  ],
  templateUrl: './about-org.html',
  styleUrl: './about-org.scss',
})
export class OrgMgtAboutOrg {
  aboutOrganizationForm: FormGroup;
  logoPreview: string | ArrayBuffer | null = null;
  private fb = inject(FormBuilder);

  constructor() {
    this.aboutOrganizationForm = this.fb.group({
      organizationName: [''],
      searchAddress: [''],
      addressLine: [''],
      city: [''],
      county: [''],
      eircode: [''],
      country: [''],

      primaryColor: ['#3f51b5'],
      secondaryColor: ['#ff4081'],

      facebook: [''],
      twitter: [''],
      instagram: [''],
      whatsapp: [''],

      email: [''],
      dialCode: ['+353'],
      phoneNumber: [''],
    });
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || !input.files.length) {
      return;
    }

    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      this.logoPreview = reader.result;
    };

    reader.readAsDataURL(file);
  }
}
