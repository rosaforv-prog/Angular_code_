import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ApiObject {
  id: string;
  name: string;
  data?: {
    year?: number;
    price?: number;
    color?: string;
    [key: string]: any;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ObjectService {
  
  private apiUrl = 'https://api.restful-api.dev/objects';

  constructor(private http: HttpClient) {}

  // Получить все объекты (GET)
  getObjects(): Observable<ApiObject[]> {
    return this.http.get<ApiObject[]>(this.apiUrl);
  }

  // Добавить новый объект (POST)
  addObject(object: { name: string; data: any }): Observable<ApiObject> {
    return this.http.post<ApiObject>(this.apiUrl, object);
  }

  // Удалить объект по id (DELETE)
  deleteObject(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}