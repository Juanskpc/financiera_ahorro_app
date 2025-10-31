import { Component, signal } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-lista-prestamos',
    imports: [
        PanelModule
    ],
    templateUrl: './lista-prestamos.component.html',
    styleUrl: './lista-prestamos.component.scss'
})
export class ListaPrestamosComponent {

    /**
     * Mostrar/ocultar modal para nuevo prestamo
     */
    mostrarNuevoPrestamo = signal(false);

    /**
     * Formulario para prestamos
     */
    frmPrestamo!: FormGroup;

    /**
     * Objeto que previsualiza el prestamo
     */
    objPrePrestamo = signal<Prestamo>({
        interes: 0,
        valorCapital: 0,
        totalPagar: 0
    });

    /**
     * Bandera para saber si se procesó el formulario
     */
    submitted = signal(false);

    agregarPrestamo() {
        this.mostrarNuevoPrestamo.set(true);
        this.objPrePrestamo.set({
            interes: 0,
            valorCapital: 0,
            totalPagar: 0
        });

        this.frmPrestamo.reset();
        this.submitted.set(false);        
    }
}

interface Prestamo {
    interes: number;
    valorCapital: number;
    totalPagar: number;
}