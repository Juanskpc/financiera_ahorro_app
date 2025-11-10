import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import config from '../config/config';
import { Prestamo } from '../../interfaces/prestamo.interface';

@Injectable({
    providedIn: 'root'
})
export class ListadoPrestamosService {

    /**
     * Declaración del api
     */
    private ApiUrl =  [config.apiUrl, config.ahorroUrl].join('/');

    constructor(
        private http: HttpClient
    ) { }

    getListadoPrestamos(): Observable<any> {
        let ruta = [this.ApiUrl, 'getListadoPrestamos'].join('/');
        return this.http.get<Prestamo[]>(ruta);
    }

    getAsociadosByName(cadena: string): Observable<any> {
        let ruta = [this.ApiUrl, 'getAsociadosByName', cadena].join('/');
        return this.http.get(ruta);
    }

    createNuevoPrestamo(prestamo: any): Observable<any> {
        let ruta = [this.ApiUrl, 'createNuevoPrestamo'].join('/');
        return this.http.post(ruta, {"prestamo": prestamo});
    }
    
    inactivarPrestamo(prestamo: any): Observable<any> {
        let ruta = [this.ApiUrl, 'inactivarPrestamo'].join('/');
        return this.http.put(ruta, {"prestamo": prestamo});
    }
    
    createAbonoPrestamo(abono: any): Observable<any> {
        let ruta = [this.ApiUrl, 'createAbonoPrestamo'].join('/');
        return this.http.post(ruta, {"abono": abono});
    }
    
    inactivarAbono(idAbono: number): Observable<any> {
        let ruta = [this.ApiUrl, 'inactivarAbono'].join('/');
        return this.http.put(ruta, {"idAbono": idAbono});
    }
    
}
