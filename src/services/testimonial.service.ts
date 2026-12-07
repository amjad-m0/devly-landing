import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Placeholder quotes, used when the demo API is not running.
const SAMPLE_TESTIMONIALS: Testimonial[] = [
  { name: 'Sarah Ali', company: 'TechEdge Solutions', quote: 'Sample quote: the team understood our needs and delivered a clean platform.', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { name: 'Ahmed Rami', company: 'NextMark Agency', quote: 'Sample quote: responsive and professional, and our site went live quickly.', avatar: 'https://randomuser.me/api/portraits/men/41.jpg' },
  { name: 'Nour Hamdy', company: 'Alt Digital', quote: 'Sample quote: great design sense and frontend work.', avatar: 'https://randomuser.me/api/portraits/women/23.jpg' }
];

export interface Testimonial {
  name: string;
  company: string;
  quote: string;
  avatar: string;
}

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private apiUrl = 'http://localhost:5000/api/testimonials';

  constructor(private http: HttpClient) {}

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(this.apiUrl).pipe(catchError(() => of(SAMPLE_TESTIMONIALS)));
  }
}
